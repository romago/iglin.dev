import { useMotion } from './useMotion'
import './SpeedGauges.css'

const ARC = 'M47.8 158.2A88 88 0 1 1 172.2 158.2'

function Gauge({ label, score, color }) {
  return (
    <div className="svc-gauge" data-score={score}>
      <svg viewBox="14 0 192 170" fill="none" strokeWidth="14.3" strokeLinecap="round" aria-hidden="true">
        <path d={ARC} stroke="#343834" />
        <path className="svc-gauge__value" d={ARC} stroke={color} pathLength="100" strokeDasharray={`${score} 200`} />
      </svg>
      <span className="svc-gauge__number">{score}</span>{' '}
      <span className="svc-gauge__label">{label}</span>
    </div>
  )
}

export default function SpeedGauges({ beforeColor = '#8a8a8a' }) {
  const ref = useMotion('gauges')
  return (
    <div className="svc-gauges" ref={ref} role="img" aria-label="Lighthouse mobile score: 33 before, 98 after">
      <Gauge label="Before" score={33} color={beforeColor} />
      <svg className="svc-gauges__arrow" viewBox="0 0 44 16" fill="none" stroke="#a3a3a3" strokeWidth="2" aria-hidden="true">
        <path d="M1 8h41M35 1l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Gauge label="After" score={98} color="var(--accent)" />
    </div>
  )
}
