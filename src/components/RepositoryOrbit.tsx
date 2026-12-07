import repositories from "../../data/repositories.json";

export default function RepositoryOrbit() {
  return (
    <section>
      <h2>Repository Constellation</h2>

      <div className="repository-orbit">
        {repositories.map((repo) => (
          <a
            key={repo.id}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="repo-node"
          >
            <h4>{repo.name}</h4>

            <small>{repo.status}</small>

            <p>{repo.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}