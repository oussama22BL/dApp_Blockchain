import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function ConverterPage({ chain }) {
  const [ether, setEther] = useState(1);
  const [wei,   setWei]   = useState("1000000000000000000");
  const [result, setResult] = useState("");
  const contract = chain.contracts.CryptoConverter;

  const etherToWei = async () => {
    const result = await contract.methods.etherEnWei(ether).call();
    setResult(`${ether} ether = ${result} wei`);
  };

  const weiToEther = async () => {
    const result = await contract.methods.weiEnEther(wei).call();
    setResult(`${wei} wei = ${result} ether`);
  };

  return (
    <ExerciseLayout number="2" title="Conversion Ether et Wei" result={result} chain={chain}>
      
      {/* Section: Conversion Ether vers Wei */}
      <div className="form-section">
        <h3>🔄 Ether vers Wei</h3>
        <FormRow label="Montant en Ether">
          <input type="number" min="0" step="0.001" value={ether} onChange={(e) => setEther(e.target.value)} />
        </FormRow>
        <div className="actions">
          <button disabled={!contract} onClick={etherToWei}>
            etherEnWei()
          </button>
        </div>
      </div>

      <hr />

      {/* Section: Conversion Wei vers Ether */}
      <div className="form-section">
        <h3>🔄 Wei vers Ether</h3>
        <FormRow label="Montant en Wei">
          <input type="number" min="0" value={wei} onChange={(e) => setWei(e.target.value)} />
        </FormRow>
        <div className="actions">
          <button disabled={!contract} onClick={weiToEther}>
            weiEnEther()
          </button>
        </div>
      </div>

    </ExerciseLayout>
  );
}