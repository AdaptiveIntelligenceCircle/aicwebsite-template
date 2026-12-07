import contributors from "../../data/contributors.json";

export default function ContributorMap() {
  return (
    <section>
      <h2>Network Formation</h2>

      <ul>
        {contributors.map((item) => (
          <li key={item.region}>
            {item.region} - {item.role}
          </li>
        ))}
      </ul>
    </section>
  );
}