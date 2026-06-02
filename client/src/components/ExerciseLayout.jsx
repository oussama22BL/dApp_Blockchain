import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import BlockchainInfo   from "./BlockchainInfo";
import TransactionInfo  from "./TransactionInfo";

export default function ExerciseLayout({ number, title, children, result, chain }) {
  return (
    <main className="page-shell">
      <div className="page-header">
        <Link className="back-link" to="/">
          <ArrowLeft size={14} />
          Sommaire
        </Link>
      </div>

      <section className="exercise-grid">
        <div className="workbench">
          <div className="workbench-header">
            <p className="eyebrow">Exercice {number}</p>
            <h1>{title}</h1>
          </div>
          
          <div className="workbench-content">
            {children}
          </div>

          <div className="result-box">
            <span>📊 Resultat</span>
            <strong>{result || "En attente d'une action"}</strong>
          </div>
        </div>

        <aside className="side-stack">
          <BlockchainInfo  chain={chain} />
          <TransactionInfo tx={chain.lastTx} />
        </aside>
      </section>
    </main>
  );
}