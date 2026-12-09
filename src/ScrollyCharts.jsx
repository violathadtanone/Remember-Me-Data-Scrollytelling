import React, { useEffect, useRef, useState } from 'react'
import { scaleLinear } from 'd3-scale'
import data from './data.json'

const groups = [
  { key: 'low', name: 'Low', detail: 'Rarely or never', color: '#94A3B8', percent: 15.7 },
  { key: 'medium', name: 'Medium', detail: 'Sometimes', color: '#B9DEFC', percent: 32.0 },
  { key: 'high', name: 'High', detail: 'Most of the time', color: '#6954A3', percent: 52.3 },
]
const xScore = scaleLinear().domain([-0.5, 27.5]).range([58, 630])
const yPercent = scaleLinear().domain([0, 40]).range([230, 28])
const number = value => Number(value).toFixed(1)

function useStorySteps(root, count) {
  const [step, setStep] = useState(count - 1)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer
    const setup = () => {
      observer?.disconnect()
      if (!('IntersectionObserver' in window) || motion.matches) {
        setStep(count - 1)
        return
      }
      const mobile = window.matchMedia('(max-width: 800px)').matches
      observer = new IntersectionObserver(entries => {
        const active = entries.filter(entry => entry.isIntersecting)
        if (active.length) setStep(Number(active[active.length - 1].target.dataset.step))
      }, { rootMargin: mobile ? '-73% 0px -26% 0px' : '-49% 0px -50% 0px' })
      root.current?.querySelectorAll('[data-step]').forEach(element => observer.observe(element))
    }
    setup()
    motion.addEventListener('change', setup)
    window.addEventListener('resize', setup)
    return () => {
      observer?.disconnect()
      motion.removeEventListener('change', setup)
      window.removeEventListener('resize', setup)
    }
  }, [root, count])
  return step
}

function Sequence({ name, steps, children }) {
  const root = useRef(null)
  const step = useStorySteps(root, steps.length)
  return <div className="story-sequence" ref={root} data-sequence={name} data-active-step={step}>
    <div className="story-visual">{children(step)}</div>
    <div className="story-steps">{steps.map((item, index) =>
      <div className={`story-step${step === index ? ' is-active' : ''}`} data-step={index} key={item.title}>
        <div className="story-step-inner"><span>{item.label}</span><h3>{item.title}</h3><p>{item.text}</p></div>
      </div>
    )}</div>
  </div>
}

function ScoreAxis({ grid = true }) {
  return <>
    {grid && [0, 10, 20, 30, 40].map(tick => <g key={tick}><line x1="58" x2="630" y1={yPercent(tick)} y2={yPercent(tick)} className="gridline" /><text x="48" y={yPercent(tick) + 4} textAnchor="end" className="axis-label">{tick}%</text></g>)}
    {!grid && <line x1="58" x2="630" y1="230" y2="230" className="axis-line" />}
    {[0, 4, 8, 12, 16, 20, 24, 27].map(tick => <text key={tick} x={xScore(tick)} y="251" textAnchor="middle" className="axis-label">{tick}</text>)}
    <text x="344" y="278" textAnchor="middle" className="axis-title">Cognitive score (0–27)</text>
  </>
}

export function CognitionStory() {
  const steps = [
    { label: 'REMEMBERING', title: 'First, remember a few words.', text: 'People were asked to recall words right away, and again after a delay. These pictures are just examples.' },
    { label: 'WORKING WITH NUMBERS', title: 'Then, work through numbers.', text: 'Another task involved subtracting seven repeatedly. For example: 100, 93, 86.' },
    { label: 'COUNTING BACK', title: 'And count backward.', text: 'Counting down might begin 20, 19, 18. Together, the tasks offer a glimpse of memory and attention.' },
    { label: 'A WIDE RANGE', title: 'Many ways of thinking, one score.', text: 'The tasks were combined into a score out of 27. About 64% of the weighted distribution falls between 12 and 19.' },
    { label: 'THE MIDDLE OF THE STORY', title: 'The average was 15.89.', text: 'That number describes a group, not a person. And this score is not a diagnosis.' },
  ]
  return <Sequence name="cognition" steps={steps}>{step => <>
    <p className="chart-kicker">{step < 3 ? 'Illustrative examples · not a test' : 'The many shapes of a score'}</p>
    <svg className="chart story-chart" viewBox="0 0 660 290" role="img" aria-labelledby="cognition-chart-title cognition-chart-desc">
      <title id="cognition-chart-title">Cognitive scores and weighted mean</title>
      <desc id="cognition-chart-desc">Illustrative activities include recalling words immediately and after a delay, subtracting sevens, and counting backward from 20. These are examples, not actual survey materials or a clinical test. Scores range from 0 to 27. The weighted mean is 15.89. The 12–15 and 16–19 bins contain 26.7 and 37.5 percent respectively. The full distribution is available in the table below.</desc>
      {step === 0 ? <g className="story-mode">
        {[60, 245, 430].map(x => <rect key={x} x={x} y="32" width="170" height="190" rx="22" fill="#eff7ff" />)}
        <path d="M143 98c-13-13-34-4-34 16 0 21 15 42 27 42 5 0 7-3 13-3s9 3 14 3c13 0 27-21 27-42 0-19-20-29-34-16Z" fill="#b8a9e0" stroke="#6954a3" strokeWidth="3" />
        <path d="M148 98q0-20 12-29m-7 14q15-13 25-6-4 12-25 12" fill="none" stroke="#6954a3" strokeWidth="4" strokeLinecap="round" />
        <circle cx="301" cy="104" r="22" fill="none" stroke="#6954a3" strokeWidth="9" />
        <path d="M317 120l42 42m-11-11 10-10m-1 19 10-10" fill="none" stroke="#6954a3" strokeWidth="9" strokeLinecap="round" />
        <path d="M515 145v28m0-14q-15-17-25-10m25 9q13-19 26-11" fill="none" stroke="#6954a3" strokeWidth="4" strokeLinecap="round" />
        <g fill="#b8a9e0" stroke="#6954a3" strokeWidth="2"><circle cx="515" cy="98" r="12" /><circle cx="499" cy="110" r="12" /><circle cx="505" cy="128" r="12" /><circle cx="525" cy="128" r="12" /><circle cx="531" cy="110" r="12" /></g><circle cx="515" cy="114" r="7" fill="#b9defc" />
        {['APPLE', 'KEY', 'FLOWER'].map((word, i) => <text key={word} x={145 + i * 185} y="205" textAnchor="middle" className="task-label">{word}</text>)}
      </g> : step < 3 ? <g className="story-mode" key={step}>
        {[85, 265, 445].map(x => <rect key={x} x={x} y="55" width="130" height="135" rx="22" fill="#eff7ff" />)}
        {(step === 1 ? ['100', '93', '86'] : ['20', '19', '18']).map((value, i) => <text key={value} x={150 + i * 180} y="143" textAnchor="middle" className="activity-number">{value}</text>)}
        <path d="M224 121h30m-10-9 10 9-10 9m160-9h30m-10-9 10 9-10 9" fill="none" stroke="#6954a3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="330" y="230" textAnchor="middle" className="activity-label">{step === 1 ? 'SUBTRACT 7 EACH TIME' : 'COUNT BACKWARD BY 1'}</text>
      </g> : <ScoreAxis />}
      {data.bins.map((bin, i) => <rect key={bin.label} data-bin={bin.label} x={xScore(i * 4 - 0.5) + 2} width={xScore(3.5) - xScore(-0.5) - 4}
        y={step >= 3 ? yPercent(bin.overall) : yPercent(0)} height={step >= 3 ? yPercent(0) - yPercent(bin.overall) : 0}
        rx="8" fill={i === 3 || i === 4 ? '#6954A3' : '#b9defc'} stroke="#6954a3" strokeWidth="1" className="animated-bar" />)}
      <g className={`story-layer ${step >= 4 ? 'is-visible' : ''}`} data-layer="mean">
        <line x1={xScore(15.89)} x2={xScore(15.89)} y1="25" y2="230" className="mean-line" />
        <rect x={xScore(15.89) - 53} y="4" width="106" height="22" rx="3" fill="#172554" />
        <text x={xScore(15.89)} y="19" textAnchor="middle" className="mean-label">Mean: 15.89</text>
      </g>
    </svg>
    <p className="story-chart-note">{step < 3 ? 'Illustrations are examples, not actual survey materials or a clinical assessment.' : 'Each rounded bar is a four-point score range; height is the weighted percentage. 11,832 people had a score; the measure is adjusted for interview mode.'}</p>
  </>}</Sequence>
}

function Legend({ shown = groups }) {
  return <div className="legend story-legend">{shown.map(group => <span key={group.key}>
    <svg aria-hidden="true" width="16" height="16"><rect x="2" y="2" width="12" height="12" rx="2" fill={group.color} stroke="#433878" /></svg>{group.name}
  </span>)}</div>
}

export function SleepStory() {
  const steps = [
    { label: 'A HUNDRED MORNINGS', title: 'Not everyone wakes up feeling rested.', text: 'Imagine 100 people, each standing in for a small share of the weighted population.' },
    { label: 'THREE KINDS OF MORNING', title: 'A little over half usually feel rested.', text: 'Some feel rested only sometimes. Others rarely or never do. These are answers about mornings—not a complete measure of sleep.' },
    { label: 'A CLOSER LOOK', title: 'What did thinking scores look like?', text: 'Low means rarely rested; medium means sometimes; high means most of the time. The scores often gather in the same range.' },
    { label: 'A SHARED RANGE', title: 'Different nights, a lot in common.', text: 'People who felt rested more often tended to score slightly higher, but the groups had a lot in common. These comparisons do not yet account for age or education.' },
  ]
  return <Sequence name="sleep" steps={steps}>{step => {
    const isDistribution = step >= 2
    return <>
      <p className="chart-kicker">{isDistribution ? 'Cognitive scores, side by side' : 'How often people wake feeling rested'}</p>
      {isDistribution ? <div className="story-mode" key={step === 2 ? 'separate' : 'combined'}>
        {step >= 3 && <Legend />}
        <svg className="chart story-chart" viewBox="0 0 660 260" role="img" aria-labelledby="sleep-dist-title sleep-dist-desc">
          <title id="sleep-dist-title">Cognitive-score distributions by sleep quality</title>
          <desc id="sleep-dist-desc">Bars show the weighted percentage within each sleep group for each four-point score interval. The separate rows share the same 0 to 40 percent scale; the combined view uses the same group percentages. A full table follows the sequence.</desc>
          {step === 2 ? groups.map((group, i) => <g key={group.key} data-distribution={group.key}>
            <text x="5" y={61 + i * 60} className="distribution-label">{group.name}</text>
            <line x1="105" x2="610" y1={65 + i * 60} y2={65 + i * 60} className="axis-line" />
            {data.bins.map((bin, j) => <rect key={bin.label} data-bin={bin.label} x={111 + j * 70} y={65 + i * 60 - bin[group.key]} width="48" height={bin[group.key]} rx="3" fill={group.color} stroke="#433878" strokeWidth="1.5" />)}
          </g>) : <>
            {[0, 10, 20, 30, 40].map(tick => <g key={tick}><line x1="105" x2="610" y1={190 - tick * 4} y2={190 - tick * 4} className="gridline" /><text x="95" y={194 - tick * 4} textAnchor="end" className="axis-label">{tick}%</text></g>)}
            {groups.map((group, i) => <g key={group.key} data-distribution={group.key}>
              {data.bins.map((bin, j) => <rect key={bin.label} data-bin={bin.label} x={111 + j * 70 + i * 16} y={190 - bin[group.key] * 4} width="15" height={bin[group.key] * 4} rx="2" fill={group.color} stroke="#433878" strokeWidth="1.5" />)}
            </g>)}
          </>}
          {data.bins.map((bin, j) => <text key={bin.label} x={135 + j * 70} y="216" textAnchor="middle" className="axis-label">{bin.label.replace('-', '–')}</text>)}
          <text x="355" y="249" textAnchor="middle" className="axis-title">Cognitive score range (0–27)</text>
        </svg>
        <p className="story-chart-note">Weighted percentage within each group; each row uses the same 0–40% scale. {data.meta.pairedN.toLocaleString()} people had both measures.</p>
      </div> : <div className="story-mode" key="proportions">
        <svg className="chart people-matrix" viewBox="0 0 660 200" role="img" aria-label="One hundred symbolic people. Rounded to whole icons: 16 rarely or never rested, 32 sometimes, and 52 most of the time. Weighted percentages rounded to one decimal are 15.7, 32.0, and 52.3 percent.">
          {Array.from({ length: 100 }, (_, i) => {
            const group = i < 16 ? groups[0] : i < 48 ? groups[1] : groups[2]
            const index = i < 16 ? i : i < 48 ? i - 16 : i - 48
            const x = step === 0 ? 105 + (i % 20) * 23 : (i < 16 ? 55 : i < 48 ? 220 : 420) + (index % (i < 16 ? 4 : 6)) * 23
            const y = step === 0 ? 48 + Math.floor(i / 20) * 32 : 32 + Math.floor(index / (i < 16 ? 4 : 6)) * 18
            return <g key={i} className="person-mark" style={{ transform: `translate(${x}px, ${y}px)` }} fill={step === 0 ? '#b9defc' : group.color} stroke="#52658a" strokeWidth="0.8">
              <circle cx="0" cy="-6" r="4" /><path d="M-6 7v-5a6 6 0 0 1 12 0v5z" />
            </g>
          })}
        </svg>
        {step === 1 && <div className="people-labels" aria-hidden="true">{groups.map(group => <div key={group.key}><strong>{group.percent.toFixed(1)}%</strong><span>{group.detail}</span></div>)}</div>}
        <p className="story-chart-note">Each icon represents roughly 1% of the weighted population, not a person. Icons round to 16 / 32 / 52; percentages to one decimal. 12,333 answered.</p>
      </div>}
    </>
  }}</Sequence>
}

export function DistributionTable() {
  return <details className="data-details distribution-table"><summary>View all weighted distribution data</summary>
    <div className="table-wrap"><table><caption>Percentages rounded to one decimal. Overall uses 11,832 available scores; sleep groups use the 11,794 respondents with both measures.</caption>
      <thead><tr><th scope="col">Score</th><th scope="col">Overall</th><th scope="col">Low</th><th scope="col">Medium</th><th scope="col">High</th></tr></thead>
      <tbody>{data.bins.map(bin => <tr key={bin.label}><th scope="row">{bin.label}</th><td>{number(bin.overall)}%</td><td>{number(bin.low)}%</td><td>{number(bin.medium)}%</td><td>{number(bin.high)}%</td></tr>)}</tbody>
    </table></div>
  </details>
}

export function AssociationStory() {
  const steps = [
    { label: 'THE HEART OF THE FINDING', title: 'A small difference remains.', text: 'Even among people of the same age and education level, those who usually felt rested scored about 0.76 points higher, on average, than those rarely rested.' },
    { label: 'LOOKING CLOSER', title: 'The difference could be smaller or larger.', text: 'The line shows a range of plausible values for the group difference. It is not a promise about any one person.' },
    { label: 'THE MIDDLE GROUP', title: 'What about feeling rested sometimes?', text: 'The estimated difference is smaller, and its range includes no difference. We cannot say there is a clear difference for this comparison.' },
  ]
  const x = scaleLinear().domain([-0.3, 1.25]).range([130, 620])
  const rows = [
    { name: 'Medium vs. low', estimate: 0.180, lower: -0.090, upper: 0.449, y: 105, color: '#B9DEFC' },
    { name: 'High vs. low', estimate: 0.759, lower: 0.493, upper: 1.025, y: 178, color: '#6954A3' },
  ]
  return <Sequence name="association" steps={steps}>{step => <>
    <p className="chart-kicker">{step === 0 ? 'The full 27-point score' : 'Magnified view · differences in points'}</p>
    <svg className="chart story-chart" viewBox="0 0 660 290" role="img" aria-labelledby="coef-title coef-desc">
      <title id="coef-title">Adjusted differences in cognitive score</title>
      <desc id="coef-desc">Compared with low sleep quality, high is an estimated 0.759 points higher on the 27-point score, 95% confidence interval 0.493 to 1.025. Medium is 0.180 points higher, interval minus 0.090 to 0.449. These are adjusted group differences, not individual benefits.</desc>
      {step === 0 ? <g>
        <text x="50" y="46" className="ruler-label">THE FULL COGNITIVE SCORE</text>
        <rect x="50" y="82" width="560" height="32" rx="16" fill="#b9defc" />
        <rect x="50" y="82" width={560 * 0.759 / 27} height="32" rx="8" fill="#6954a3" />
        {[0, 9, 18, 27].map(tick => <g key={tick}><line x1={50 + 560 * tick / 27} x2={50 + 560 * tick / 27} y1="122" y2="130" stroke="#52658a" /><text x={50 + 560 * tick / 27} y="151" textAnchor="middle" className="axis-label">{tick}</text></g>)}
        <line x1={50 + 560 * 0.759 / 27} x2="105" y1="79" y2="48" stroke="#6954a3" strokeWidth="2" />
        <text x="50" y="203" className="ruler-number">+0.759</text>
        <text x="51" y="230" className="axis-title">estimated difference, not a total score</text>
      </g> : <>
      <line x1={x(0)} x2={x(0)} y1="42" y2="223" className="zero-line" />
      <text x={x(0)} y="27" textAnchor="middle" className="axis-label">No difference</text>
      {rows.map((row, i) => <g key={row.name} data-comparison={i === 0 ? 'medium' : 'high'} className={`story-layer ${step >= (i === 0 ? 2 : 1) ? 'is-visible' : ''}`}>
        <text x="14" y={row.y - 20} className="coef-label">{row.name}</text>
        <line x1={x(row.lower)} x2={x(row.upper)} y1={row.y} y2={row.y} stroke="#433878" strokeWidth="7" />
        <line x1={x(row.lower)} x2={x(row.upper)} y1={row.y} y2={row.y} stroke={row.color} strokeWidth="4" />
        {[row.lower, row.upper].map(v => <line key={v} x1={x(v)} x2={x(v)} y1={row.y - 8} y2={row.y + 8} stroke="#433878" strokeWidth="2" />)}
        <circle cx={x(row.estimate)} cy={row.y} r="7" fill={row.color} stroke="#433878" strokeWidth="2" />
        <text x={x(row.estimate)} y={row.y + 27} textAnchor="middle" className="coef-value">+{row.estimate.toFixed(3)}</text>
      </g>)}
      {[-0.25, 0, 0.5, 1].map(tick => <g key={tick}><line x1={x(tick)} x2={x(tick)} y1="225" y2="230" className="axis-line" /><text x={x(tick)} y="250" textAnchor="middle" className="axis-label">{tick}</text></g>)}
      <text x="365" y="280" textAnchor="middle" className="axis-title">Difference in cognitive-score points</text>
      </>}
    </svg>
    <p className="story-chart-note">{step === 0 ? 'The purple segment is the estimated difference, not a total score. The full ruler spans 0–27 points.' : '95% confidence intervals: high 0.493 to 1.025; medium −0.090 to 0.449. Compared with low sleep, accounting for age and education; 11,791 complete cases.'}</p>
  </>}</Sequence>
}

export function AgeStory() {
  const steps = [
    { label: 'A GLIMPSE AT 60', title: 'What about growing older?', text: 'Start with estimated averages for 60-year-old high school graduates. These points describe groups, not individual people.' },
    { label: 'A GLIMPSE AT 70', title: 'A different age, different people.', text: 'At 70, the estimated scores look different. This compares different respondents; it does not follow the same people over time.' },
    { label: 'A GLIMPSE AT 80', title: 'Does the connection change with age?', text: 'In our primary analysis, we did not find clear evidence that the connection between sleep and cognitive performance differed by age. That does not prove the relationship is identical at every age.' },
    { label: 'ANOTHER PART OF THE PICTURE', title: 'Education matters, too.', text: 'At age 70, compare the usually-rested group across two education levels. These are associations, not proof of what caused the difference.' },
  ]
  const x = scaleLinear().domain([0, 27]).range([165, 610])
  return <Sequence name="age" steps={steps}>{step => {
    const selectedAge = [60, 70, 80, 70][step]
    const choices = step === 3 ? [
      { key: 'school', label: 'High school', education: 'High school graduate', sleep: 'High', color: '#B8A9E0' },
      { key: 'college', label: 'College+', education: 'College and above', sleep: 'High', color: '#6954A3' },
    ] : groups.map(group => ({
      ...group, label: group.name, education: 'High school graduate', sleep: group.name,
    }))
    return <>
      <p className="chart-kicker">{step === 3 ? 'Usually rested · age 70' : `High school graduates · age ${selectedAge}`}</p>
      <svg className="chart story-chart" viewBox="0 0 660 285" role="img" aria-labelledby="age-title age-desc">
        <title id="age-title">Estimated group scores at age {selectedAge}</title>
        <desc id="age-desc">The circles mark model-estimated average scores and the whiskers are 95% confidence intervals. The comparisons are between different respondents, not observations of the same people over time. A table of estimates at age 70 follows.</desc>
        {choices.map((choice, i) => {
          const current = data.predictions.find(p => p.age === selectedAge && p.education === choice.education && p.sleep === choice.sleep)
          const row = 57 + i * 57
          return <g key={choice.key} data-age-group={choice.key}>
            <text x="5" y={row + 5} className="distribution-label">{choice.label}</text>
            <line x1={x(0)} x2={x(27)} y1={row} y2={row} className="score-ruler" />
            <g className="age-marker" style={{ transform: `translate(${x(current.estimate)}px, 0)` }}>
              <line x1={x(current.lower) - x(current.estimate)} x2={x(current.upper) - x(current.estimate)} y1={row} y2={row} stroke="#172554" strokeWidth="3" />
              {[current.lower, current.upper].map(value => <line key={value} x1={x(value) - x(current.estimate)} x2={x(value) - x(current.estimate)} y1={row - 6} y2={row + 6} stroke="#172554" strokeWidth="2" />)}
              <circle cx="0" cy={row} r="6" fill={choice.color} stroke="#433878" strokeWidth="1.6" />
              <text x="0" y={row + 23} textAnchor="middle" className="age-value">{number(current.estimate)}</text>
            </g>
          </g>
        })}
        {[0, 9, 18, 27].map(tick => <g key={tick}><line x1={x(tick)} x2={x(tick)} y1="224" y2="230" className="axis-line" /><text x={x(tick)} y="247" textAnchor="middle" className="axis-label">{tick}</text></g>)}
        <text x="387" y="276" textAnchor="middle" className="axis-title">Estimated average score (0–27)</text>
      </svg>
      <p className="story-chart-note">Circles mark estimated group averages; whiskers show 95% confidence intervals. These are not individual predictions.</p>
    </>
  }}</Sequence>
}

export function PredictionTable() {
  return <details className="data-details distribution-table"><summary>View model estimates and uncertainty at age 70</summary>
    <div className="table-wrap"><table><caption>Survey-weighted estimated group means (95% confidence interval), at age 70.</caption>
      <thead><tr><th scope="col">Education</th>{groups.map(g => <th scope="col" key={g.key}>{g.name} sleep</th>)}</tr></thead>
      <tbody>{['High school graduate', 'College and above'].map(education => <tr key={education}><th scope="row">{education}</th>{groups.map(group => {
        const p = data.predictions.find(row => row.age === 70 && row.education === education && row.sleep === group.name)
        return <td key={group.key}>{number(p.estimate)} ({number(p.lower)}–{number(p.upper)})</td>
      })}</tr>)}</tbody>
    </table></div>
  </details>
}
