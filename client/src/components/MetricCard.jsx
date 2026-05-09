export default function MetricCard({ label, value, helper, status }) {
  return (
    <article className="metric-card">
      <div className="metric-card__top">
        <div className="metric-card__label">{label}</div>
        {status ? <span className={`status-badge status-badge--${status}`}>{status}</span> : null}
      </div>

      <div className="metric-card__value">{value}</div>

      {helper ? <div className="metric-card__helper">{helper}</div> : null}
    </article>
  );
}