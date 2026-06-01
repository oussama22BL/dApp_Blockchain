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
    setResult(`Nombre ajoute: ${number}`);
  };

  return (
    <ExerciseLayout number="6" title="Liste de nombres et somme" result={result} chain={chain}>
      <div className="form-grid">
        <FormRow label="Nombre a ajouter">
          <input type="number" min="0" value={number} onChange={(e) => setNumber(e.target.value)} />
        </FormRow>
        <FormRow label="Index a lire">
          <input type="number" min="0" value={index} onChange={(e) => setIndex(e.target.value)} />
        </FormRow>
      </div>
      <div className="actions">
        <button disabled={!contract || !chain.account} onClick={add}>ajouterNombre()</button>
        <button disabled={!contract} onClick={async () => setResult(`Element ${index} = ${await contract.methods.getElement(index).call()}`)}>getElement()</button>
        <button disabled={!contract} onClick={async () => setResult(`Tableau = [${(await contract.methods.afficheTableau().call()).join(", ")}]`)}>afficheTableau()</button>
        <button disabled={!contract} onClick={async () => setResult(`Somme = ${await contract.methods.calculerSomme().call()}`)}>calculerSomme()</button>
      </div>
    </ExerciseLayout>
  );
}