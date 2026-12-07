import { useEffect, useState } from "react";

const quotes = [
  "Technology should expand human agency.",
  "Institutions should survive founders.",
  "Governance is infrastructure.",
  "Meaning matters.",
  "The future requires stewardship.",
  "Coordination without capture."
];

export default function QuoteRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="quote-rotator">
      <p>{quotes[index]}</p>
    </div>
  );
}