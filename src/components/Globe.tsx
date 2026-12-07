import QuoteRotator from "./QuoteRotator";

export default function Globe() {
  return (
    <section className="globe-wrapper">

      <div id="globe-container" />

      <div className="hero-overlay">

        <h1>
          Adaptive Intelligence Circle
        </h1>

        <p>
          Human Agency.
          Governance.
          Public-Interest Infrastructure.
        </p>

        <QuoteRotator />

        <div className="hero-actions">
          <a href="/whitepaper">
            Whitepaper
          </a>

          <a href="/third-path">
            The Third Path
          </a>

          <a href="https://github.com/AdaptiveIntelligenceCircle">
            GitHub
          </a>
        </div>

      </div>

    </section>
  );
}