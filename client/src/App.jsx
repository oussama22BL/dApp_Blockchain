import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import { Blocks, Calculator, CircleDollarSign, CreditCard, ListPlus, Move, Plus, Type, WandSparkles } from "lucide-react";
import { useBlockchain } from "./web3/useBlockchain";
import AdditionPage from "./pages/AdditionPage";
import ConverterPage from "./pages/ConverterPage";
import StringsPage from "./pages/StringsPage";
import PositivePage from "./pages/PositivePage";
import ParityPage from "./pages/ParityPage";
import ArrayPage from "./pages/ArrayPage";
import RectanglePage from "./pages/RectanglePage";
import PaymentPage from "./pages/PaymentPage";

const exercises = [
  { path: "/exercice-1", title: "Addition", text: "Deux additions: state/view et pure.", icon: Plus },
  { path: "/exercice-2", title: "Conversion Ether", text: "Convertir Ether vers Wei et inversement.", icon: CircleDollarSign },
  { path: "/exercice-3", title: "Chaines", text: "Message, concatenation, longueur, comparaison.", icon: Type },
  { path: "/exercice-4", title: "Nombre positif", text: "Tester si un entier est strictement positif.", icon: Calculator },
  { path: "/exercice-5", title: "Parite", text: "Verifier pair ou impair.", icon: WandSparkles },
  { path: "/exercice-6", title: "Tableau", text: "Ajouter, lire et sommer une liste de nombres.", icon: ListPlus },
  { path: "/exercice-7", title: "Rectangle", text: "Heritage, deplacement, surface et dimensions.", icon: Move },
  { path: "/exercice-8", title: "Payment", text: "Recevoir et retirer des ethers.", icon: CreditCard }
];

function Home({ chain }) {
  return (
    <main className="home">
      <section className="home-hero">
        <div>
          <p className="eyebrow">Blockchain et Web3</p>
          <h1>dApp des exercices Solidity TP 3</h1>
          <p className="intro">
            Interface ReactJS pour tester les 8 contrats Solidity avec Truffle, Ganache et Web3.js.
          </p>
        </div>
        <div className="status-strip">
          <Blocks size={20} />
          <span>{chain.status}</span>
          <strong>Bloc {chain.lastBlock ?? "-"}</strong>
        </div>
      </section>
      <section className="exercise-menu">
        {exercises.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link to={item.path} className="exercise-card" key={item.path}>
              <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
              <Icon size={24} />
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </Link>
          );
        })}
      </section>
    </main>
  );
}

export default function App() {
  const chain = useBlockchain();

  return (
    <Routes>
      <Route path="/" element={<Home chain={chain} />} />
      <Route path="/exercice-1" element={<AdditionPage chain={chain} />} />
      <Route path="/exercice-2" element={<ConverterPage chain={chain} />} />
      <Route path="/exercice-3" element={<StringsPage chain={chain} />} />
      <Route path="/exercice-4" element={<PositivePage chain={chain} />} />
      <Route path="/exercice-5" element={<ParityPage chain={chain} />} />
      <Route path="/exercice-6" element={<ArrayPage chain={chain} />} />
      <Route path="/exercice-7" element={<RectanglePage chain={chain} />} />
      <Route path="/exercice-8" element={<PaymentPage chain={chain} />} />
    </Routes>
  );
}
