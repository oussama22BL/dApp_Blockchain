import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function AdditionPage({ chain }) {
  const [stateValues, setStateValues] = useState({ a: 10, b: 15 });
  const [pureValues,  setPureValues]  = useState({ a: 4,  b: 9  });
  const [result, setResult] = useState("");
  const contract = chain.contracts.Addition;

  const saveState = async () => {
    const receipt = await contract.methods.setNombres(stateValues.a, stateValues.b).send({ from: chain.account });
    chain.setLastTx(receipt);
    await chain.refreshBlock();
    setResult(`Variables modifiees: ${stateValues.a} et ${stateValues.b}`);
  };

  const addition1 = async () => {
    setResult(`Somme des variables d'etat = ${await contract.methods.addition1().call()}`);
  };

  const addition2 = async () => {
    setResult(`Somme pure = ${await contract.methods.addition2(pureValues.a, pureValues.b).call()}`);
  };

  return (
    <ExerciseLayout number="1" title="Addition de deux nombres" result={result} chain={chain}>
      
      {/* Section 1: State Variables */}
      <div className="form-section">
        <h3>🔧 Variables d'État</h3>
        <div className="form-grid">
          <FormRow label="Nombre 1">
            <input type="number" value={stateValues.a} onChange={(e) => setStateValues({ ...stateValues, a: e.target.value })} />
          </FormRow>
          <FormRow label="Nombre 2">
            <input type="number" value={stateValues.b} onChange={(e) => setStateValues({ ...stateValues, b: e.target.value })} />
          </FormRow>
        </div>
        <div className="actions">
          <button onClick={saveState} disabled={!contract || !chain.account}>Enregistrer</button>
          <button onClick={addition1} disabled={!contract}>addition1()</button>
        </div>
      </div>

      {/* Divider */}
      <hr />

      {/* Section 2: Pure Functions */}
      <div className="form-section">
        <h3>📐 Fonction Pure</h3>
        <div className="form-grid">
          <FormRow label="Parametre a">
            <input type="number" value={pureValues.a} onChange={(e) => setPureValues({ ...pureValues, a: e.target.value })} />
          </FormRow>
          <FormRow label="Parametre b">
            <input type="number" value={pureValues.b} onChange={(e) => setPureValues({ ...pureValues, b: e.target.value })} />
          </FormRow>
        </div>
        <div className="actions">
          <button onClick={addition2} disabled={!contract}>addition2()</button>
        </div>
      </div>

    </ExerciseLayout>
  );
}