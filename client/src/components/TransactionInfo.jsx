import React from "react";
import { ReceiptText } from "lucide-react";

export default function TransactionInfo({ tx }) {
  return (
    <aside className="info-panel">
      <div className="panel-title">
        <ReceiptText size={15} />
        <span>Derniere transaction</span>
      </div>
      {tx ? (
        <dl>
          <dt>Hash</dt>
          <dd className="mono">{`${tx.transactionHash.slice(0, 10)}…${tx.transactionHash.slice(-6)}`}</dd>
          <dt>Gas</dt>
          <dd>{tx.gasUsed}</dd>
          <dt>Bloc</dt>
          <dd>{tx.blockNumber}</dd>
          <dt>Statut</dt>
          <dd style={{ color: tx.status ? "var(--green)" : "#ff5050" }}>
            {tx.status ? "✓ Reussie" : "✗ Echouee"}
          </dd>
        </dl>
      ) : (
        <p className="muted">Aucune transaction depuis cette interface.</p>
      )}
    </aside>
  );
}