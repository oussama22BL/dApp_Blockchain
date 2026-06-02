import React from "react";
import { RefreshCw, Wallet } from "lucide-react";

export default function BlockchainInfo({ chain }) {
  const formatAddress = (addr) => {
    if (!addr) return "Non connecte";
    return `${addr.slice(0, 8)}…${addr.slice(-6)}`;
  };

  const formatDateTime = (timestamp) => {
    if (!timestamp) return "—";
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("fr-FR") + " " + date.toLocaleTimeString("fr-FR");
  };

  return (
    <aside className="info-panel">
      <div className="panel-title">
        <Wallet size={15} />
        <span>Blockchain</span>
      </div>

      {/* Infos du réseau */}
      <div className="info-section">
        <h4>Infos du réseau :</h4>
        <dl>
          <dt>URL</dt>
          <dd className="mono">{chain.rpcUrl || "—"}</dd>
          <dt>ID</dt>
          <dd className="mono">{chain.networkId || "—"}</dd>
        </dl>
      </div>

      {/* Infos du contrat */}
      <div className="info-section">
        <h4>Infos du contrat :</h4>
        <dl>
          <dt>Adresse</dt>
          <dd className="mono">{formatAddress(chain.account)}</dd>
          <dt>Compte</dt>
          <dd className="mono">{formatAddress(chain.account)}</dd>
        </dl>
      </div>

      {/* Infos du dernier bloc */}
      <div className="info-section">
        <h4>Infos du dernier bloc :</h4>
        <dl>
          <dt>N°</dt>
          <dd>{chain.lastBlock ?? "—"}</dd>
          {chain.lastBlockInfo && (
            <>
              <dt>Hash</dt>
              <dd className="mono">{chain.lastBlockInfo.hash ? `${chain.lastBlockInfo.hash.slice(0, 10)}…${chain.lastBlockInfo.hash.slice(-8)}` : "—"}</dd>
              <dt>Timestamp</dt>
              <dd>{formatDateTime(chain.lastBlockInfo.timestamp)}</dd>
              <dt>parentHash</dt>
              <dd className="mono">{chain.lastBlockInfo.parentHash ? `${chain.lastBlockInfo.parentHash.slice(0, 10)}…${chain.lastBlockInfo.parentHash.slice(-8)}` : "—"}</dd>
              <dt>nonce</dt>
              <dd className="mono">{chain.lastBlockInfo.nonce ?? "—"}</dd>
              <dt>transactions</dt>
              <dd>{chain.lastBlockInfo.transactions ?? "—"}</dd>
              <dt>miner</dt>
              <dd className="mono">{chain.lastBlockInfo.miner ? `${chain.lastBlockInfo.miner.slice(0, 8)}…${chain.lastBlockInfo.miner.slice(-6)}` : "—"}</dd>
              <dt>difficulty</dt>
              <dd>{chain.lastBlockInfo.difficulty ?? "—"}</dd>
              <dt>gasLimit</dt>
              <dd>{chain.lastBlockInfo.gasLimit ?? "—"}</dd>
              <dt>gasUsed</dt>
              <dd>{chain.lastBlockInfo.gasUsed ?? "—"}</dd>
              <dt>size</dt>
              <dd>{chain.lastBlockInfo.size ?? "—"}</dd>
            </>
          )}
        </dl>
      </div>

      <button className="ghost-button" onClick={chain.connect} type="button">
        <RefreshCw size={14} />
        Actualiser
      </button>
    </aside>
  );
}