import { useState } from "react";
import Navbar from "../components/Navbar";

function Prediction() {

  const [ph, setPh] = useState("");
  const [temp, setTemp] = useState("");
  const [inoculum, setInoculum] = useState("");
  const [hours, setHours] = useState("");
  const [rpm, setRpm] = useState("");
  const [oxygen, setOxygen] = useState("");

  const [result, setResult] = useState(null);

  const predictYield = () => {

    const prediction =
      (
        Number(ph) * 2 +
        Number(temp) * 0.5 +
        Number(inoculum) * 3 +
        Number(hours) * 0.2 +
        Number(rpm) * 0.05 +
        Number(oxygen) * 0.4
      ).toFixed(2);

    setResult(prediction);
  };

  return (
    <div className="container">

      <Navbar />

      <h1>FEROVIA</h1>

      <h2>AI Yield Prediction</h2>

      <div className="prediction-card">

        <input
          placeholder="pH"
          value={ph}
          onChange={(e) => setPh(e.target.value)}
        />

        <input
          placeholder="Temperature"
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
        />

        <input
          placeholder="Inoculum %"
          value={inoculum}
          onChange={(e) => setInoculum(e.target.value)}
        />

        <input
          placeholder="Incubation Hours"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
        />

        <input
          placeholder="Agitation RPM"
          value={rpm}
          onChange={(e) => setRpm(e.target.value)}
        />

        <input
          placeholder="Dissolved Oxygen"
          value={oxygen}
          onChange={(e) => setOxygen(e.target.value)}
        />

        <button onClick={predictYield}>
          Predict Yield
        </button>

        {result && (
          <h3>
            Predicted Yield: {result} %
          </h3>
        )}

      </div>

    </div>
  );
}

export default Prediction;