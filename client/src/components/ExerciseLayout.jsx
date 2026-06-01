import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import BlockchainInfo   from "./BlockchainInfo";
import TransactionInfo  from "./TransactionInfo";

export default function ExerciseLayout({ number, title, children, result, chain }) {
  return (
    <main className="page-shell">
      <Link className="back-link" to="/">
        <ArrowLeft size={14} />
        Sommaire
      </Link>

      <section className="exercise-grid">
        <div className="workbench">
          <p className="eyebrow">Exercice {number}</p>
          <h1>{title}</h1>
          {children}
          <div className="result-box">
            <span>Resultat</span>
            <strong>{result || "En attente d'une action"}</strong>
          </div>
        </div>

        <div className="side-stack">
          <BlockchainInfo  chain={chain} />
          <TransactionInfo tx={chain.lastTx} />
        </div>
      </section>
    </main>
  );
}