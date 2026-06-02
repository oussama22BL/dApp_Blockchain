import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function ArrayPage({ chain }) {
  const [number, setNumber] = useState(5);
  const [index,  setIndex]  = useState(0);
  const [result, setResult] = useState("");
  const contract = chain.contracts.TableauNombres;

  const add = async () => {
    const receipt = await contract.methods.ajouterNombre(number).send({ from: chain.account });
    chain.setLastTx(receipt);
    await chain.refreshBlock();
    setResult(`✓ Nombre ajoute: ${number}`);
  };

  const getElement = async () => {
    const element = await contract.methods.getElement(index).call();
    setResult(`Element [${index}] = ${element}`);
  };

  const getArray = async () => {
    const array = await contract.methods.afficheTableau().call();
    setResult(`Tableau = [${array.join(", ")}]`);
  };

  const getSum = async () => {
    const sum = await contract.methods.calculerSomme().call();
    setResult(`Somme = ${sum}`);
  };

  return (
    <ExerciseLayout number="6" title="Liste de nombres et somme" result={result} chain={chain}>
      
      {/* Section: Ajout */}
      <div className="form-section">
        <h3>➕ Ajouter un Element</h3>
        <FormRow label="Nombre a ajouter">
          <input type="number" min="0" value={number} onChange={(e) => setNumber(e.target.value)} />
        </FormRow>
        <div className="actions">
          <button disabled={!contract || !chain.account} onClick={add}>ajouterNombre()</button>
        </div>
      </div>

      <hr />

      {/* Section: Lecture */}
      <div className="form-section">
        <h3>🔍 Lire et Afficher</h3>
        <FormRow label="Index a lire">
          <input type="number" min="0" value={index} onChange={(e) => setIndex(e.target.value)} />
        </FormRow>
        <div className="actions">
          <button disabled={!contract} onClick={getElement}>getElement()</button>
          <button disabled={!contract} onClick={getArray}>afficheTableau()</button>
        </div>
      </div>

      <hr />

      {/* Section: Calcul */}
      <div className="form-section">
        <h3>💭 Calcul</h3>
        <div className="actions">
          <button disabled={!contract} onClick={getSum}>calculerSomme()</button>
        </div>
      </div>

    </ExerciseLayout>
  );
}