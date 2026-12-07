import milestones from "../../data/milestones.json";

export default function Timeline() {
  return (
    <section>
      <h2>Institutional Timeline</h2>

      {milestones.map((item) => (
        <div key={item.title}>
          <h3>{item.year}</h3>
          <strong>{item.title}</strong>
          <p>{item.description}</p>
        </div>
      ))}
    </section>
  );
}