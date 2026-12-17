export default function SectionHeading({ eyebrow, title, text, number }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{number && <span className="section-number">{number} / </span>}{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {text && <p className="section-description">{text}</p>}
    </div>
  )
}
