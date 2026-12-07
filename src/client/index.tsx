import "./styles.css";

import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import createGlobe from "cobe";
import usePartySocket from "partysocket/react";

// import QuoteRotator from "../components/QuoteRotator";
// import RepositoryOrbit from "../components/RepositoryOrbit";
// import Timeline from "../components/Timeline";
// import ContributorMap from "../components/ContributorMap";
// import GovernancePulse from "../components/GovernancePulse";
// The type of messages we'll be receiving from the server
import type { OutgoingMessage } from "../shared";

const quotes = [
  "Technology should expand human agency.",
  "Institutions should survive founders.",
  "Governance is infrastructure.",
  "Meaning matters.",
  "The future requires stewardship.",
  "Coordination without capture."
];

function App() {
	// A reference to the canvas element where we'll render the globe
	const canvasRef = useRef<HTMLCanvasElement>(null);
	// The number of markers we're currently displaying
	const [counter, setCounter] = useState(0);
	// A map of marker IDs to their positions
	// Note that we use a ref because the globe's `onRender` callback
	// is called on every animation frame, and we don't want to re-render
	// the component on every frame.
	const positions = useRef<
		Map<
			string,
			{
				location: [number, number];
				size: number;
			}
		>
	>(new Map());
	// Connect to the PartyServer server (stable)
	const socket = usePartySocket({
		room: "default",
		party: "globe",
		onMessage(evt) {
			const message = JSON.parse(evt.data as string) as OutgoingMessage;
			if (message.type === "add-marker") {
				// Add the marker to our map
				positions.current.set(message.position.id, {
					location: [message.position.lat, message.position.lng],
					size: message.position.id === socket.id ? 0.1 : 0.05,
				});
				// Update the counter
				setCounter((c) => c + 1);
			} else {
				// Remove the marker from our map
				positions.current.delete(message.id);
				// Update the counter
				setCounter((c) => c - 1);
			}
		},
	});

	useEffect(() => {
		if (!canvasRef.current) return;

		// The angle of rotation of the globe
		// We'll update this on every frame to make the globe spin
		let phi = 0;

		const globe = createGlobe(canvasRef.current, {
			devicePixelRatio: 2,
			width: 400 * 2,
			height: 400 * 2,
			phi: 0,
			theta: 0,
			dark: 1,
			diffuse: 0.8,
			mapSamples: 16000,
			mapBrightness: 6,
			baseColor: [0.3, 0.3, 0.3],
			markerColor: [0.8, 0.1, 0.1],
			glowColor: [0.2, 0.2, 0.2],
			markers: [],
			opacity: 0.7,
			onRender: (state) => {
				// Called on every animation frame.
				// `state` will be an empty object, return updated params.

				// Get the current positions from our map
				state.markers = [...positions.current.values()];

				// Rotate the globe
				state.phi = phi;
				phi += 0.01;
			},
		});

		return () => {
			globe.destroy();
		};
	}, []);

	// return (
	// 	<div className="App">
	// 		<h1>Adaptive Intelligence Circle</h1>

	// 		<p>
	// 		Human Agency · Governance · Public-Interest Infrastructure
	// 		</p>
	// 		{counter !== 0 ? (
	// 			<p>
	// 				<b>{counter}</b> {counter === 1 ? "person" : "people"} connected.
	// 			</p>
	// 		) : (
	// 			<p>&nbsp;</p>
	// 		)}

	// 		{/* The canvas where we'll render the globe */}
	// 		<canvas
	// 			ref={canvasRef}
	// 			style={{ width: 400, height: 400, maxWidth: "100%", aspectRatio: 1 }}
	// 		/>

	// 		{/* <QuoteRotator />

	// 		<RepositoryOrbit />

	// 		<GovernancePulse />

	// 		<Timeline />

	// 		<ContributorMap /> */}

	// 		{/* Let's give some credit */}
	// 		<p>
	// 			Powered by <a href="https://cobe.vercel.app/">🌏 Cobe</a>,{" "}
	// 			<a href="https://www.npmjs.com/package/phenomenon">Phenomenon</a> and{" "}
	// 			<a href="https://npmjs.com/package/partyserver/">🎈 PartyServer</a>
	// 		</p>
	// 	</div>
	return (
    <div className="App">

      <h1>Adaptive Intelligence Circle</h1>

      <p>
        Human Agency · Governance · Public-Interest Infrastructure
      </p>

      <p
        style={{
          fontStyle: "italic",
          color: "#ddd",
          maxWidth: "600px",
          margin: "0 auto 20px"
        }}
      >
        {quotes[quoteIndex]}
      </p>

      <canvas
        ref={canvasRef}
        style={{
          width: 400,
          height: 400,
          maxWidth: "100%",
          aspectRatio: 1
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "20px"
        }}
      >
        <a href="WHITEPAPER_LINK">Whitepaper</a>

        <a href="THIRD_PATH_LINK">The Third Path</a>

        <a href="https://github.com/AdaptiveIntelligenceCircle">
          GitHub
        </a>
      </div>

    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
createRoot(document.getElementById("root")!).render(<App />);
