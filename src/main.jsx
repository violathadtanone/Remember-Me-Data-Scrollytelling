import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { CognitionStory, SleepStory, DistributionTable, AssociationStory, AgeStory, PredictionTable } from './ScrollyCharts.jsx'
import './style.css'

function SectionHeading({ eyebrow, title, children }) {
  return <div className="section-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {children && <p className="section-intro">{children}</p>}
  </div>
}

function People() {
  const root = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.1 })
    if (root.current) observer.observe(root.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={root} className={`people-introduction${visible ? ' is-visible' : ''}`}>
    <svg viewBox="0 0 600 205" className="population-art" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => <g key={i} className="population-person" style={{ animationDelay: `${i * 25}ms` }} transform={`translate(${28 + (i % 10) * 60} ${35 + Math.floor(i / 10) * 48})`} fill={['#6954a3', '#52658a', '#b9defc', '#b8a9e0'][i % 4]}>
        <circle cy="-10" r="7" /><path d="M-11 13V4a11 11 0 0 1 22 0v9z" />
      </g>)}
    </svg>
    <p className="people-count">11,791 <span>people in the main analysis</span></p>
    <p className="caption">Figures are symbolic, not individual respondents or a count of the sample.</p>
    <details className="data-details"><summary>Who is included?</summary><p>Of 12,395 respondents with eligible survey weights and design information, 604 were excluded for missing model data. These are unweighted counts. The 2022 weights were unavailable for the new Early Generation X cohort, which is not represented in this analysis.</p></details>
  </div>
}

function SleepingGrandparent({ className = '' }) {
  return <svg className={`sleeping-art ${className}`} viewBox="0 0 560 390" aria-hidden="true">
    <path d="M47 302C37 195 66 77 167 47c115-34 254 9 311 101 29 47 37 102 29 154Z" fill="#202c56" />
    <path d="M376 78a39 39 0 1 0 48 48 34 34 0 0 1-48-48Z" fill="#b9defc" />
    <g fill="#e6dfff">
      <path d="M131 76l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM461 163l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM230 58l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      <circle cx="317" cy="100" r="2" /><circle cx="94" cy="153" r="2" /><circle cx="441" cy="94" r="2" />
    </g>
    <path d="M66 282c0-15 12-27 27-27h365c15 0 27 12 27 27v25H66Z" fill="#6954a3" />
    <path d="M67 299h418v20H67z" fill="#433878" />
    <path d="M78 318v14m396-14v14" stroke="#b8a9e0" strokeWidth="7" strokeLinecap="round" />
    <path d="M84 237c-2-19 9-30 30-31l82-2c18 0 29 12 29 30v28H91c-5-8-7-16-7-25Z" fill="#f8f5ff" />
    <path d="M98 214c25-7 71-7 102 0M95 250c29 6 75 7 110 0" fill="none" stroke="#d7d4e9" strokeWidth="3" strokeLinecap="round" />
    <path d="M131 208c-5-26 10-46 36-49 27-3 49 14 51 39 1 9-3 17-8 23l-62 14c-11-6-17-15-17-27Z" fill="#b7bac9" />
    <path d="M148 199c7-15 23-22 39-17 11 3 18 11 20 20 2 7 8 12 12 16 3 3 1 7-4 8l-9 2c-4 11-13 18-27 19-16 1-31-7-36-19-4-9-2-19 5-29Z" fill="#dfb49e" />
    <path d="M141 207c-6-22 8-42 30-44 17-1 33 8 37 23-11-7-22-9-33-5-8 3-13 9-16 18-7-4-13-1-18 8Z" fill="#d8d9e3" />
    <path d="M150 190c4-12 15-20 27-20m-29 26c7-8 15-12 25-12m-27 22c3-4 6-6 10-7" fill="none" stroke="#a4a8ba" strokeWidth="3" strokeLinecap="round" />
    <path d="M182 210q7 4 13 0m8 18q-5 5-12 3" fill="none" stroke="#694e59" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M194 247c18-23 51-33 79-32 36 2 57 15 83 16 31 1 52-5 78 9 16 9 24 19 29 35H182c0-10 4-20 12-28Z" fill="#b8a9e0" />
    <path d="M192 249c41-8 76-5 113 3 44 10 89 9 143 1" fill="none" stroke="#eee9fa" strokeWidth="7" strokeLinecap="round" />
    <path d="M242 267q45 8 89 6m26 0q33-1 64-7" fill="none" stroke="#8f80bc" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M60 335h434" stroke="#b9defc" strokeWidth="3" strokeLinecap="round" opacity=".7" />
  </svg>
}

function MoonSky() {
  return <svg className="hero-moon" viewBox="0 0 500 390" aria-hidden="true">
    <defs>
      <radialGradient id="moon-glow">
        <stop offset="0" stopColor="#b9defc" stopOpacity=".24" />
        <stop offset="1" stopColor="#b9defc" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="moon-light" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#e3efff" /><stop offset="1" stopColor="#b8a9e0" />
      </linearGradient>
      <mask id="crescent-mask">
        <circle cx="250" cy="190" r="118" fill="white" />
        <circle cx="304" cy="142" r="102" fill="black" />
      </mask>
    </defs>
    <circle cx="250" cy="190" r="190" fill="url(#moon-glow)" />
    <g className="moon-figure">
      <circle cx="250" cy="190" r="118" fill="url(#moon-light)" mask="url(#crescent-mask)" />
    </g>
    <g fill="#e6dfff">
      <path d="M92 80l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM398 100l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM378 285l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      <circle cx="141" cy="258" r="2" /><circle cx="357" cy="56" r="2.5" /><circle cx="422" cy="207" r="1.8" /><circle cx="76" cy="196" r="1.5" /><circle cx="315" cy="338" r="1.5" />
    </g>
  </svg>
}

function Owl() {
  return <svg className="opening-owl" viewBox="0 0 120 110" aria-hidden="true">
    <path d="M25 35 28 12 45 23Q60 18 75 23L92 12l3 23c8 12 9 29 5 43-5 17-20 25-40 25S25 95 20 78c-4-14-3-31 5-43Z" fill="#6954a3" />
    <path d="M27 60q-10 10-4 23 5 10 16 11M93 60q10 10 4 23-5 10-16 11" fill="#433878" />
    <ellipse cx="44" cy="49" rx="17" ry="19" fill="#f0ecfa" /><ellipse cx="76" cy="49" rx="17" ry="19" fill="#f0ecfa" />
    <circle cx="46" cy="50" r="6" fill="#172554" /><circle cx="74" cy="50" r="6" fill="#172554" />
    <circle cx="48" cy="48" r="2" fill="#b9defc" /><circle cx="76" cy="48" r="2" fill="#b9defc" />
    <path d="m55 61 5 6 5-6Z" fill="#b9defc" />
    <path d="M48 80q12 8 24 0M42 101v5m36-5v5" fill="none" stroke="#b8a9e0" strokeWidth="3" strokeLinecap="round" />
  </svg>
}

function App() {
  return <>
    <a className="skip-link" href="#story">Skip to story</a>
    <header className="hero">
      <div className="academic-notice">For internal academic use at Duke University.</div>
      <nav className="hero-nav"><a className="brand" href="#top">REMEMBER ME <span>✦</span></a><a href="#sources">About the research ↗</a></nav>
      <div className="hero-inner" id="top">
        <div className="hero-copy"><p className="eyebrow hero-eyebrow">A data story about sleep and memory <span>✦</span></p>
          <h1>Sleep, thinking,<br /><em>and growing older.</em></h1>
          <p>What does feeling rested have to do with how we think as we age?</p>
          <a className="scroll-cue" href="#story"><span>↓</span> SCROLL TO EXPLORE</a>
        </div>
        <MoonSky />
      </div>
      <div className="hero-bottom"><span>2022 HEALTH AND RETIREMENT STUDY</span><span>A STORY ABOUT PEOPLE, NOT JUST NUMBERS</span></div>
    </header>

    <main id="story">
      <section className="opening section"><div className="reading-narrow"><p className="eyebrow"><span>THE QUESTION</span></p><h2 className="opening-text">Does a good night's sleep go hand in hand with a sharper mind?</h2><p>As we grow older, sleep and cognitive health are both important parts of everyday life. We explored whether people who feel more rested also tend to do better on cognitive assessments.</p><p>A connection does not tell us whether one causes the other.</p><Owl /></div></section>

      <section className="section section-sky" id="sample"><div className="container split"><SectionHeading eyebrow="First, the people" title={<>Every number is <em>someone’s story.</em></>}>Our glimpse comes from the 2022 Health and Retirement Study: people living in communities and nursing homes across the United States.</SectionHeading><People /></div></section>

      <section className="section section-lavender" id="cognition"><div className="container">
        <SectionHeading eyebrow="A window into thinking" title={<>What does remembering <em>look like?</em></>}>Thinking is wonderfully complicated. Researchers used a handful of simple tasks to capture just part of it.</SectionHeading>
        <CognitionStory />
      </div></section>

      <section className="section section-sky" id="sleep"><div className="container">
        <SectionHeading eyebrow="A question about mornings" title={<>How rested <em>do we feel?</em></>}>People were asked how often they felt rested in the morning. Let’s imagine their answers as a room of 100 people.</SectionHeading>
        <SleepStory /><DistributionTable />
      </div></section>

      <section className="section section-lavender" id="finding"><div className="container">
        <SectionHeading eyebrow="Looking a little closer" title={<>Is there a difference <em>beneath the overlap?</em></>}>Age and education can also shape the picture. Taking them into account lets us make a more careful comparison.</SectionHeading>
        <AssociationStory />
      </div></section>

      <section className="section section-sky" id="age"><div className="container">
        <SectionHeading eyebrow="Across the years" title={<>Different ages.<br /><em>Different stories.</em></>}>Let’s travel across the ages represented in the model, and see what changes when we look at education.</SectionHeading>
        <AgeStory /><PredictionTable />
      </div></section>

      <section className="section section-dark" id="meaning"><div className="container conclusion"><div><p className="eyebrow">Where the story leaves us</p><h2>More good mornings.<br /><em>More to learn.</em></h2><SleepingGrandparent className="conclusion-sleeper" /></div><div><p className="conclusion-lead">People who usually felt rested tended to perform slightly better on cognitive assessments, even after accounting for age and education. The difference was small, and we cannot tell whether better sleep caused it.</p><p>This is a snapshot, not a film of people aging. Sleep was self-reported, incomplete responses were excluded, and other factors such as health may matter too.</p><p>Public health departments could consider including sleep health education in healthy aging programs, and evaluate initiatives before broader implementation.</p><p>Studies that follow people over time or test interventions can help us understand more. For now, the people behind the numbers remind us why <strong>the question matters.</strong></p></div></div></section>

      <section className="section section-offwhite" id="sources"><div className="container sources"><div><p className="eyebrow">Sources &amp; methods</p><h2>The story <em>behind the story.</em></h2></div><div><p>Based on a research project using the 2022 Health and Retirement Study, Wave 16, from the RAND HRS Longitudinal File 2022, Version 2.</p><p>The Health and Retirement Study is sponsored by the National Institute on Aging and the Social Security Administration and conducted by the University of Michigan.</p><ul><li><a href="https://hrs.isr.umich.edu/">Health and Retirement Study ↗</a></li><li><a href="https://www.rand.org/health/surveys/hrs/citation-instructions.html">RAND HRS data and citation information ↗</a></li><li><a href="https://doi.org/10.5664/jcsm.3782">Gildner et al. (2014), sleep and cognition ↗</a></li><li><a href="https://pubmed.ncbi.nlm.nih.gov/30759177/">McSorley et al. (2019), sleep and cognitive function ↗</a></li></ul>
        <details className="data-details"><summary>More about the analysis</summary><p>The analysis uses the HRS community and nursing home respondent weight, survey strata and clusters. Weights for the new Early Generation X cohort were unavailable in this data release, so that cohort is not represented. Some missing cognitive components are imputed by HRS, and the score is adjusted for interview mode. Descriptive analyses exclude remaining missing values separately. Our primary analysis used survey-weighted multiple linear regression, adjusting for age and education. The primary linear model's sleep-by-age interaction test had p = 0.607; its fitted group differences are constant across ages. A supplementary ordinal regression analysis suggested that the relationship may vary by age (interaction p = 0.022). However, concerns about that model's assumptions and fit mean its findings should be interpreted cautiously.</p><p>RAND documentation flags potential duplicate cases in the 2020 and 2022 releases. Duplicate records could affect counts or estimates, but their effect on this analysis has not been assessed; the original sample was not altered.</p></details>
      </div></div></section>
    </main>
    <footer><span>REMEMBER ME <b>✦</b></span><span>A data story about sleep &amp; cognition</span><a href="#top">BACK TO TOP ↑</a><p className="footer-notice">For internal academic use at Duke University.</p></footer>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
