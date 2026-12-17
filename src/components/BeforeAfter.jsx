import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

export default function BeforeAfter({ before, after }) {
  const [position, setPosition] = useState(52)
  return (
    <div className="comparison">
      <img src={before} alt="Original image before colour grading" className="comparison-image" />
      <div className="comparison-after" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <img src={after} alt="Final colour graded image" className="comparison-image" />
      </div>
      <div className="comparison-line" style={{ left: `${position}%` }}><span><MoveHorizontal size={17} /></span></div>
      <span className="comparison-label before-label">BEFORE</span>
      <span className="comparison-label after-label">AFTER</span>
      <input aria-label="Compare original and graded image" className="comparison-range" type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} />
    </div>
  )
}
