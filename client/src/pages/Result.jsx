// Prediction results
import React from "react";

export default function Result({ prediction }) {
  return (
    <div>
      <h2>Prediction Results</h2>
      <pre>{JSON.stringify(prediction, null, 2)}</pre>
    </div>
  );
}
