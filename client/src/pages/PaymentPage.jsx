import React, { useState } from "react";
import ExerciseLayout from "../components/ExerciseLayout";
import { FormRow } from "../components/FormRow";

export default function PaymentPage({ chain }) {
  const [amount, setAmount] = useState("0.1");
  const [result, setResult] = useState("");
  const contract = chain.contracts.Payment;

  const pay = async () => {
    const value = chain.web3.utils.toWei(amount, "ether");
    const receipt = await contract.methods.receivePayment().send({ from: chain.account, value });
    chain.setLastTx(receipt);
    await chain.refreshBlock();
    setResult(`${amount} ether envoye au contrat`);
  };

  const withdraw = async () => {
    const receipt = await contract.methods.withdraw().send({ from: chain.account });
    chain.setLastTx(receipt);
    await chain.refreshBlock();
    setResult("Solde retire vers le destinataire");
  };

  return (
    <ExerciseLayout number="8" title="Paiement avec msg.sender et msg.value" result={result} chain={chain}>
      <FormRow label="Montant en Ether">
        <input type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </FormRow>
      <div className="actions">
        <button disabled={!contract || !chain.account || !chain.web3} onClick={pay}>receivePayment()</button>
        <button disabled={!contract || !chain.account} onClick={withdraw}>withdraw()</button>
        <button disabled={!contract || !chain.web3} onClick={async () => setResult(`Solde = ${chain.web3.utils.fromWei(await contract.methods.getBalance().call(), "ether")} ETH`)}>
          getBalance()
        </button>
        <button disabled={!contract} onClick={async () => setResult(`Destinataire = ${await contract.methods.recipient().call()}`)}>
          recipient()
        </button>
      </div>
    </ExerciseLayout>
  );
}