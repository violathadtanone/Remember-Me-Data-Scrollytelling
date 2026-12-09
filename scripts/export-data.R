#!/usr/bin/env Rscript

# Run locally against the ignored research data; never export respondent records.
library(readr)
library(dplyr)
library(survey)
library(jsonlite)

input <- "ref/randhrs2022_v1.csv"
output <- "src/data.json"
if (!file.exists(input)) stop("Missing local research dataset: ", input)

data <- read_csv(input, col_select = c(
  r16wtcrnh, rastratum, rasecu, r16cog27, r16sleeprt, r16agey_e, raeduc
), show_col_types = FALSE)
if (nrow(problems(data)) > 0) stop("CSV parsing problems must be resolved before exporting.")
if (any(!is.na(data$r16sleeprt) & !data$r16sleeprt %in% 1:3) ||
    any(!is.na(data$raeduc) & !data$raeduc %in% 1:5) ||
    any(!is.na(data$r16cog27) & (data$r16cog27 < 0 | data$r16cog27 > 27))) {
  stop("Unexpected sleep, education, or cognition values in input.")
}

eligible <- data |>
  filter(!is.na(r16wtcrnh), r16wtcrnh > 0, !is.na(rastratum), !is.na(rasecu)) |>
  mutate(
    r16sleeprt = factor(r16sleeprt, levels = c(3, 2, 1), labels = c("Low", "Medium", "High")),
    raeduc = factor(raeduc, levels = 1:5, labels = c(
      "Less than high school", "GED", "High school graduate", "Some college", "College and above"
    ))
  )

design <- svydesign(ids = ~rasecu, strata = ~rastratum, weights = ~r16wtcrnh,
                    nest = TRUE, data = eligible)
analysis <- subset(design, !is.na(r16cog27) & !is.na(r16sleeprt) &
                     !is.na(r16agey_e) & !is.na(raeduc))
model <- svyglm(r16cog27 ~ r16sleeprt + r16agey_e + raeduc,
                design = analysis, family = gaussian())
full <- svyglm(r16cog27 ~ r16sleeprt * r16agey_e + raeduc,
               design = analysis, family = gaussian())

stopifnot(nrow(eligible) == 12395, nrow(analysis$variables) == 11791)
stopifnot(sum(!is.na(eligible$r16cog27)) == 11832,
          sum(!is.na(eligible$r16sleeprt)) == 12333,
          round(weighted.mean(eligible$r16cog27, eligible$r16wtcrnh, na.rm = TRUE), 2) == 15.89,
          round(weighted.mean(eligible$r16agey_e, eligible$r16wtcrnh, na.rm = TRUE), 2) == 69.14)
sleep_weights <- tapply(eligible$r16wtcrnh, eligible$r16sleeprt, sum)
stopifnot(all(round(100 * sleep_weights / sum(sleep_weights), 1) == c(15.7, 32.0, 52.3)))
expected <- c(r16sleeprtMedium = 0.180, r16sleeprtHigh = 0.759, r16agey_e = -0.136)
stopifnot(all(abs(coef(model)[names(expected)] - expected) < 0.001))
intervals <- confint(model, df = df.residual(model))
stopifnot(all(round(intervals["r16sleeprtMedium", ], 3) == c(-0.090, 0.449)),
          all(round(intervals["r16sleeprtHigh", ], 3) == c(0.493, 1.025)))
interaction_p <- regTermTest(full, ~r16sleeprt:r16agey_e, method = "Wald")$p
stopifnot(abs(interaction_p - 0.607) < 0.001)

# The overall distribution uses all observed cognitive scores; group
# distributions additionally require observed sleep, as in the original QMD.
cognitive <- eligible |> filter(!is.na(r16cog27)) |>
  mutate(bin = cut(r16cog27, breaks = seq(-0.5, 27.5, by = 4),
                   labels = c("0-3", "4-7", "8-11", "12-15", "16-19", "20-23", "24-27")))
if (any(is.na(cognitive$bin))) stop("A cognitive score fell outside the export bins.")
paired <- cognitive |> filter(!is.na(r16sleeprt))
cells <- paired |> count(r16sleeprt, bin, .drop = FALSE)
if (any(cells$n < 11)) stop("A group/bin cell has fewer than 11 respondents; do not export.")
distribution <- paired |>
  group_by(r16sleeprt, bin, .drop = FALSE) |>
  summarise(weight = sum(r16wtcrnh), .groups = "drop") |>
  group_by(r16sleeprt) |>
  mutate(percent = round(100 * weight / sum(weight), 3)) |>
  ungroup()
overall <- cognitive |>
  group_by(bin, .drop = FALSE) |>
  summarise(weight = sum(r16wtcrnh), .groups = "drop") |>
  mutate(percent = round(100 * weight / sum(weight), 3))

grid <- expand.grid(
  r16agey_e = 60:85,
  raeduc = levels(eligible$raeduc),
  r16sleeprt = levels(eligible$r16sleeprt),
  KEEP.OUT.ATTRS = FALSE
)
grid$raeduc <- factor(grid$raeduc, levels = levels(eligible$raeduc))
grid$r16sleeprt <- factor(grid$r16sleeprt, levels = levels(eligible$r16sleeprt))
pred <- predict(model, newdata = grid, se.fit = TRUE)
critical <- qt(0.975, df = df.residual(model))
grid$estimate <- round(as.numeric(pred), 4)
grid$lower <- round(as.numeric(pred) - critical * as.numeric(SE(pred)), 4)
grid$upper <- round(as.numeric(pred) + critical * as.numeric(SE(pred)), 4)
predictions <- grid |>
  transmute(age = r16agey_e, education = as.character(raeduc),
            sleep = as.character(r16sleeprt), estimate, lower, upper)

result <- list(
  meta = list(
    source = "RAND HRS Longitudinal File 2022 V2; eligible Wave 16",
    cognitiveN = nrow(cognitive),
    pairedN = nrow(paired),
    confidenceDf = df.residual(model),
    confidenceMethod = "Survey-design standard error and t critical value for conditional mean"
  ),
  bins = data.frame(
    label = as.character(overall$bin), overall = overall$percent,
    low = distribution$percent[distribution$r16sleeprt == "Low"],
    medium = distribution$percent[distribution$r16sleeprt == "Medium"],
    high = distribution$percent[distribution$r16sleeprt == "High"]
  ),
  predictions = predictions
)
write_json(result, output, auto_unbox = TRUE, pretty = TRUE, digits = 4)
cat("Exported aggregate data:", output, "\n")
cat("Eligible:", nrow(eligible), "complete:", nrow(analysis$variables),
    "paired:", nrow(paired), "minimum group/bin cell:", min(cells$n), "\n")
cat("Reduced coefficients:\n"); print(round(coef(model), 4))
cat("Reduced confidence intervals:\n"); print(round(intervals, 3))
cat("Interaction p:", round(interaction_p, 4), "prediction df:", df.residual(model), "\n")
