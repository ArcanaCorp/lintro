export default function CardStatics({ ico, title, value = "0" }) {
    return (
        <article className="dashboard-stat-card">
            <span className="dashboard-stat-card__icon">{ico}</span>
            <p>{title}</p>
            <strong>{value}</strong>
        </article>
    );
}
