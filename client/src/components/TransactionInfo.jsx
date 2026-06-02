import React from "react";
import { ReceiptText } from "lucide-react";

export default function TransactionInfo({ tx }) {
  const formatAddress = (addr) => {
    if (!addr) return "—";
    return `${addr.slice(0, 8)}…${addr.slice(-6)}`;
  };

  const formatHash = (hash) => {
    if (!hash) return "—";
    return `${hash.slice(0, 10)}…${hash.slice(-8)}`;
  };

  const formatDateTime = (timestamp) => {
    if (!timestamp) return "—";
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("fr-FR") + " " + date.toLocaleTimeString("fr-FR");
  };

  const formatValue = (value) => {
    if (!value) return "0 ETH";
    try {
      const ether = parseInt(value) / 1e18;
      return ether + " ETH";
    } catch {
      return value;
    }
  };

  return (
    <aside className="info-panel">
      <div className="panel-title">
        <ReceiptText size={15} />
        <span>Transactions ({tx ? "1" : "0"})</span>
      </div>

      {tx ? (
        <>
          <div className="info-section">
            <h4>Transaction #{tx.blockNumber ? "1" : "—"}</h4>
            <dl>
              <dt>Numéro</dt>
              <dd>{tx.transactionIndex || "—"}</dd>
              <dt>Expéditeur</dt>
              <dd className="mono">{formatAddress(tx.from)}</dd>
              <dt>Destinataire</dt>
              <dd className="mono">{formatAddress(tx.to || tx.contractAddress)}</dd>
              <dt>Hash</dt>
              <dd className="mono">{formatHash(tx.transactionHash)}</dd>
              <dt>Nonce</dt>
              <dd>{tx.nonce ?? "—"}</dd>
              <dt>Montant</dt>
              <dd>{formatValue(tx.value)}</dd>
              <dt>Frais de transaction (Gas)</dt>
              <dd>{tx.gasPrice ? `${parseInt(tx.gasPrice)} Wei` : "N/A"}</dd>
              <dt>Limite de Gas</dt>
              <dd>{tx.gas || tx.gasLimit || "—"}</dd>
              <dt>Gas utilisé</dt>
              <dd>{tx.gasUsed || "N/A"}</dd>
              <dt>Solde après transaction</dt>
              <dd className="mono">
                {tx.balanceAfterWei 
                  ? `${(parseInt(tx.balanceAfterWei) / 1e18).toFixed(2)} ETH`
                  : "—"}
              </dd>
              <dt>Statut</dt>
              <dd style={{ color: tx.status ? "var(--green)" : "#ff5050" }}>
                {tx.status ? "✓ Reussie" : "✗ Echouee"}
              </dd>
              <dt>Bloc</dt>
              <dd>{tx.blockNumber || "—"}</dd>
              <dt>Horodatage</dt>
              <dd>
                {tx.block && tx.block.timestamp
                  ? formatDateTime(tx.block.timestamp)
                  : "Date inconnue"}
              </dd>
              <dt>Fonction appelée</dt>
              <dd className="mono">{tx.functionName || "setNombre(nb: uint)"}</dd>
              <dt>Nom du contrat</dt>
              <dd className="link" style={{ color: "#4CAF50" }}>Parite.sol</dd>
            </dl>
          </div>
        </>
      ) : (
        <p className="muted">Aucune transaction depuis cette interface.</p>
      )}
    </aside>
  );
}