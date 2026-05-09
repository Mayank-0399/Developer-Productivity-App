export default function SectionCard({ title, subtitle, children, className = "" }) {
  return (
    <section className={`section-card ${className}`}>
      <div className="section-card__header">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </div>
      <div>{children}</div>
    </section>
  );
}