import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function ParityPage({ chain }) {
  const [value, setValue] = useState(8);
  const [result, setResult] = useState("");
  const contract = chain.contracts.Parite;

  const check = async () => {
    const pair = await contract.methods.estPair(value).call();
    setResult(pair ? `✓ ${value} est pair` : `✗ ${value} est impair`);
  };

  return (
    <ExerciseLayout number="5" title="Verification de la parite" result={result} chain={chain}>
      
      <div className="form-section">
        <h3>🔠 Vérification</h3>
        <FormRow label="Nombre entier">
          <input type="number" min="0" value={value} onChange={(e) => setValue(e.target.value)} />
        </FormRow>
        <div className="actions">
          <button disabled={!contract} onClick={check}>estPair()</button>
        </div>
      </div>

    </ExerciseLayout>
  );
}