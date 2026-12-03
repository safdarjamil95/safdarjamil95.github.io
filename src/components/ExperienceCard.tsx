type ExperienceCardProps = {
  item: {
    role: string;
    organization: string;
    location: string;
    period: string;
    bullets: string[];
    link?: string;
  };
};

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <article className="entry">
      <div className="entry-heading">
        <h4>{item.role}</h4>
        <p className="entry-meta">{item.period}</p>
      </div>
      <p className="entry-meta">
        {item.link ? <a href={item.link}>{item.organization}</a> : item.organization}, {item.location}
      </p>
      <ul className="detail-list">
        {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
    </article>
  );
}
