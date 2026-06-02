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
    setResult(`✓ Rectangle deplace vers (${coords.x}, ${coords.y})`);
  };

  const getCoords = async () => {
    const xy = await contract.methods.afficheXY().call();
    setResult(`Coordonnees = (${xy.join(", ")})`);
  };

  const getInfos = async () => {
    const infos = await contract.methods.afficheInfos().call();
    setResult(infos);
  };

  const getArea = async () => {
    const area = await contract.methods.surface().call();
    setResult(`Surface = ${area}`);
  };

  const getDimensions = async () => {
    const dims = await contract.methods.afficheLoLa().call();
    setResult(`Longueur / Largeur = ${dims.join(" / ")}`);
  };

  return (
    <ExerciseLayout number="7" title="Forme et Rectangle" result={result} chain={chain}>
      
      {/* Section: Déplacement */}
      <div className="form-section">
        <h3>🛍️ Deplacer le Rectangle</h3>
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
        </div>
      </div>

      <hr />

      {/* Section: Informations */}
      <div className="form-section">
        <h3>📄 Informations</h3>
        <div className="actions">
          <button disabled={!contract} onClick={getCoords}>afficheXY()</button>
          <button disabled={!contract} onClick={getInfos}>afficheInfos()</button>
          <button disabled={!contract} onClick={getArea}>surface()</button>
          <button disabled={!contract} onClick={getDimensions}>afficheLoLa()</button>
        </div>
      </div>

    </ExerciseLayout>
  );
}