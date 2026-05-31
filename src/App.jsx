import { useState } from "react";

export default function App() {
  const [destination, setDestination] = useState("");
  const [itinerary, setItinerary] = useState("");

  const generateTrip = () => {
    setItinerary(`
SMART TRAVEL PLAN

Destination: ${destination}

DAY 1
- Hotel Check-in
- Local Sightseeing

DAY 2
- Explore Attractions
- Food Experience

DAY 3
- Shopping
- Departure

Estimated Budget: Rs 21000
`);
  };

  const simulateWeatherAlert = () => {
    setItinerary(`
WEATHER ALERT

Heavy Rain Expected

Updated Plan

DAY 2
- Museum Visit
- Indoor Food Tour
- Shopping Mall

Trip Updated Successfully
`);
  };

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h1>AI Travel Planning Engine</h1>

      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={{ width: "100%", padding: "10px" }}
      />

      <br />
      <br />

      <button onClick={generateTrip}>
        Generate Trip
      </button>

      <button
        onClick={simulateWeatherAlert}
        style={{ marginLeft: "10px" }}
      >
        Weather Alert
      </button>

      <hr />

      <pre>{itinerary}</pre>
    </div>
  );
}