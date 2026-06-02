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

  const getMessage = async () => {
    const msg = await contract.methods.getMessage().call();
    setResult(msg);
  };

  const concatenate = async () => {
    const result = await contract.methods.concatener(a, b).call();
    setResult(result);
  };

  const concatenateWMessage = async () => {
    const result = await contract.methods.concatenerAvec(b).call();
    setResult(result);
  };

  const getLength = async () => {
    const length = await contract.methods.longueur(a).call();
    setResult(`Longueur = ${length}`);
  };

  const compare = async () => {
    const isSame = await contract.methods.comparer(a, b).call();
    setResult(isSame ? "✓ Les chaines sont identiques" : "✗ Les chaines sont differentes");
  };

  return (
    <ExerciseLayout number="3" title="Gestion des chaines de caracteres" result={result} chain={chain}>
      
      {/* Section 1: Message */}
      <div className="form-section">
        <h3>📝 Message Persistant</h3>
        <FormRow label="Message">
          <input value={message} onChange={(e) => setMessage(e.target.value)} />
        </FormRow>
        <div className="actions">
          <button onClick={saveMessage} disabled={!contract || !chain.account}>setMessage()</button>
          <button onClick={getMessage} disabled={!contract}>getMessage()</button>
        </div>
      </div>

      <hr />

      {/* Section 2: Concatenation */}
      <div className="form-section">
        <h3>➕ Concatenation</h3>
        <div className="form-grid">
          <FormRow label="Chaine a"><input value={a} onChange={(e) => setA(e.target.value)} /></FormRow>
          <FormRow label="Chaine b"><input value={b} onChange={(e) => setB(e.target.value)} /></FormRow>
        </div>
        <div className="actions">
          <button disabled={!contract} onClick={concatenate}>concatener()</button>
          <button disabled={!contract} onClick={concatenateWMessage}>concatenerAvec()</button>
        </div>
      </div>

      <hr />

      {/* Section 3: Analyse */}
      <div className="form-section">
        <h3>🔎 Analyse de Chaines</h3>
        <div className="actions">
          <button disabled={!contract} onClick={getLength}>longueur()</button>
          <button disabled={!contract} onClick={compare}>comparer()</button>
        </div>
      </div>

    </ExerciseLayout>
  );
}