import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function ConverterPage({ chain }) {
  const [ether, setEther] = useState(1);
  const [wei,   setWei]   = useState("1000000000000000000");
  const [result, setResult] = useState("");
  const contract = chain.contracts.CryptoConverter;

  return (
    <ExerciseLayout number="2" title="Conversion Ether et Wei" result={result} chain={chain}>
      <div className="form-grid">
        <FormRow label="Montant en Ether">
          <input type="number" min="0" value={ether} onChange={(e) => setEther(e.target.value)} />
        </FormRow>
        <FormRow label="Montant en Wei">
          <input type="number" min="0" value={wei} onChange={(e) => setWei(e.target.value)} />
        </FormRow>
      </div>
      <div className="actions">
        <button disabled={!contract} onClick={async () => setResult(`${ether} ether = ${await contract.methods.etherEnWei(ether).call()} wei`)}>
          etherEnWei()
        </button>
        <button disabled={!contract} onClick={async () => setResult(`${wei} wei = ${await contract.methods.weiEnEther(wei).call()} ether`)}>
          weiEnEther()
        </button>
      </div>
    </ExerciseLayout>
  );
}