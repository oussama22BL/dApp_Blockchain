import React from "react";
import { RefreshCw, Wallet } from "lucide-react";

export default function BlockchainInfo({ chain }) {
  return (
    <aside className="info-panel">
      <div className="panel-title">
        <Wallet size={15} />
        <span>Blockchain</span>
      </div>
      <dl>
        <dt>Etat</dt>
        <dd>{chain.status}</dd>
        <dt>Compte</dt>
        <dd className="mono">{chain.account ? `${chain.account.slice(0, 8)}…${chain.account.slice(-6)}` : "Non connecte"}</dd>
        <dt>Reseau</dt>
        <dd>{chain.networkId || "—"}</dd>
        <dt>Dernier bloc</dt>
        <dd>{chain.lastBlock ?? "—"}</dd>
      </dl>
      <button className="ghost-button" onClick={chain.connect} type="button">
        <RefreshCw size={14} />
        Actualiser
      </button>
    </aside>
  );
}