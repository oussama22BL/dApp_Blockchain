import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function RectanglePage({ chain }) {
  const [coords, setCoords] = useState({ x: 2, y: 4 });
  const [result, setResult] = useState("");
  const contract = chain.contracts.Rectangle;

  const move = async () => {
    const receipt = await contract.methods.deplacerForme(coords.x, coords.y).send({ from: chain.account });
    chain.setLastTx(receipt);
    await chain.refreshBlock();
    setResult(`Rectangle deplace vers (${coords.x}, ${coords.y})`);
  };

  return (
    <ExerciseLayout number="7" title="Forme et Rectangle" result={result} chain={chain}>
      <div className="form-grid">
        <FormRow label="Coordonnee x">
          <input type="number" min="0" value={coords.x} onChange={(e) => setCoords({ ...coords, x: e.target.value })} />
        </FormRow>
        <FormRow label="Coordonnee y">
          <input type="number" min="0" value={coords.y} onChange={(e) => setCoords({ ...coords, y: e.target.value })} />
        </FormRow>
      </div>
      <div className="actions">
        <button disabled={!contract || !chain.account} onClick={move}>deplacerForme()</button>
        <button disabled={!contract} onClick={async () => setResult(`Coordonnees = (${(await contract.methods.afficheXY().call()).join(", ")})`)}>afficheXY()</button>
        <button disabled={!contract} onClick={async () => setResult(await contract.methods.afficheInfos().call())}>afficheInfos()</button>
        <button disabled={!contract} onClick={async () => setResult(`Surface = ${await contract.methods.surface().call()}`)}>surface()</button>
        <button disabled={!contract} onClick={async () => setResult(`Longueur/Largeur = ${(await contract.methods.afficheLoLa().call()).join(" / ")}`)}>afficheLoLa()</button>
      </div>
    </ExerciseLayout>
  );
}