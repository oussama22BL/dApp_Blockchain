import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function StringsPage({ chain }) {
  const [message, setMessage] = useState("Bonjour");
  const [a, setA] = useState("Block");
  const [b, setB] = useState("chain");
  const [result, setResult] = useState("");
  const contract = chain.contracts.GestionChaines;

  const saveMessage = async () => {
    const receipt = await contract.methods.setMessage(message).send({ from: chain.account });
    chain.setLastTx(receipt);
    await chain.refreshBlock();
    setResult(`Message enregistre: ${message}`);
  };

  return (
    <ExerciseLayout number="3" title="Gestion des chaines de caracteres" result={result} chain={chain}>
      <FormRow label="Message">
        <input value={message} onChange={(e) => setMessage(e.target.value)} />
      </FormRow>
      <div className="actions">
        <button onClick={saveMessage} disabled={!contract || !chain.account}>setMessage()</button>
        <button onClick={async () => setResult(await contract.methods.getMessage().call())} disabled={!contract}>getMessage()</button>
      </div>

      <hr />

      <div className="form-grid">
        <FormRow label="Chaine a"><input value={a} onChange={(e) => setA(e.target.value)} /></FormRow>
        <FormRow label="Chaine b"><input value={b} onChange={(e) => setB(e.target.value)} /></FormRow>
      </div>
      <div className="actions">
        <button disabled={!contract} onClick={async () => setResult(await contract.methods.concatener(a, b).call())}>concatener()</button>
        <button disabled={!contract} onClick={async () => setResult(await contract.methods.concatenerAvec(b).call())}>concatenerAvec()</button>
        <button disabled={!contract} onClick={async () => setResult(`Longueur = ${await contract.methods.longueur(a).call()}`)}>longueur()</button>
        <button disabled={!contract} onClick={async () => setResult((await contract.methods.comparer(a, b).call()) ? "Les chaines sont identiques" : "Les chaines sont differentes")}>comparer()</button>
      </div>
    </ExerciseLayout>
  );
}