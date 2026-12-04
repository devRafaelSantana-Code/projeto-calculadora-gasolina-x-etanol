import { useState, type SubmitEvent } from "react";

import "./App.css";
import logoImg from "./assets/images/bomba-de-gasolina.png";

interface ResultProps {
   title: string;
   gasolina: string;
   etanol: string;
}

const ETHANOL_EFFICIENCY_THRESHOLD = 0.7;

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
   style: "currency",
   currency: "BRL",
});

function formatCurrency(value: number): string {
   return currencyFormatter.format(value);
}

export function App() {
   const [gasolina, setGasolina] = useState<number>(0);
   const [etanol, setEtanol] = useState<number>(0);
   const [result, setResult] = useState<ResultProps | null>(null);

   function calcular(event: SubmitEvent<HTMLFormElement>) {
      event.preventDefault();

      if (etanol <= 0 || gasolina <= 0) {
         alert("Por favor, introduza valores maiores que zero!");
         return;
      }

      const ratio = etanol / gasolina;
      const isEthanolBetter = ratio < ETHANOL_EFFICIENCY_THRESHOLD;

      setResult({
         title: isEthanolBetter
            ? "Abasteça com ETANOL!"
            : "Abasteça com GASOLINA!",
         gasolina: formatCurrency(gasolina),
         etanol: formatCurrency(etanol),
      });

      setEtanol(0);
      setGasolina(0);
   }

   return (
      <main className="container">
         <img className="logo" src={logoImg} alt="Logo Calculadora" />

         <h1>Qual a melhor opção?</h1>

         <form className="form" onSubmit={calcular}>
            <label htmlFor="etanol">Etanol (preço por litro):</label>
            <input
               id="etanol"
               className="input"
               type="number"
               placeholder="1,50"
               min="0.01"
               step="0.01"
               required
               value={etanol || ""}
               onChange={(e) => setEtanol(e.target.valueAsNumber || 0)}
            />

            <label htmlFor="gasolina">Gasolina (preço por litro):</label>
            <input
               id="gasolina"
               className="input"
               type="number"
               placeholder="1,50"
               min="0.01"
               step="0.01"
               required
               value={gasolina || ""}
               onChange={(e) => setGasolina(e.target.valueAsNumber || 0)}
            />

            <button className="button" type="submit">
               Calcular
            </button>
         </form>

         {result && (
            <section className="result">
               <h2>{result.title}</h2>
               <span>Gasolina: {result.gasolina}</span>
               <span>Etanol: {result.etanol}</span>
            </section>
         )}
      </main>
   );
}

export default App;
