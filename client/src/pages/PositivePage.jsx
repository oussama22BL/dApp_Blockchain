import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function PositivePage({ chain }) {
  const [value, setValue] = useState(12);
  const [result, setResult] = useState("");
  const contract = chain.contracts.Positif;

  const checkPositive = async () => {
    const isPositive = await contract.methods.estPositif(value).call();
    setResult(isPositive ? "✓ Le nombre est positif" : "✗ Le nombre n'est pas positif");
  };

  return (
    <ExerciseLayout number="4" title="Verifier si un nombre est positif" result={result} chain={chain}>
      
      <div className="form-section">
        <h3>🔍 Vérification</h3>
        <FormRow label="Nombre entier">
          <input type="number" value={value} onChange={(e) => setValue(e.target.value)} />
        </FormRow>
        <div className="actions">
          <button disabled={!contract} onClick={checkPositive}>
            estPositif()
          </button>
        </div>
      </div>

    </ExerciseLayout>
  );
}