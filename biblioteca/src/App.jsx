import { useState } from "react";
import { books, genres } from "./data/books";
import { emit } from "./lib/eventBus";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";
import { Button } from "./components/ui/button";

export default function App() {
  // Estados elevados: ficam aqui e descem por props
  const [activeGenre, setActiveGenre] = useState("Todos");
  const [loans, setLoans] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showActivity, setShowActivity] = useState(true);

  function selectGenre(genre) {
    setActiveGenre(genre);
    emit(`Filtro aplicado: ${genre}`);
  }

  function lend(book) {
    const alreadyLoaned = loans.some((loan) => loan.id === book.id);
    if (!book.available || alreadyLoaned) return;

    // Imutável: cria um array novo com spread, sem push
    setLoans((previous) => [...previous, book]);
    emit(`Livro emprestado: ${book.title}`);
  }

  function giveBack(book) {
    // filter devolve um array novo sem o livro devolvido
    setLoans((previous) => previous.filter((loan) => loan.id !== book.id));
    emit(`Livro devolvido: ${book.title}`);
  }

  return (
    // A classe "dark" fica neste elemento raiz
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Header
          loanCount={loans.length}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(!darkMode)}
        />

        <main className="mx-auto max-w-6xl space-y-6 p-4">
          <FilterBar genres={genres} activeGenre={activeGenre} onSelectGenre={selectGenre} />
          <BookGrid books={books} activeGenre={activeGenre} loans={loans} onLend={lend} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <LoanPanel loans={loans} onGiveBack={giveBack} />
            <ReservationForm />
            <div className="space-y-2">
              <Button variant="outline" size="sm" onClick={() => setShowActivity(!showActivity)}>
                {showActivity ? "Ocultar atividade" : "Mostrar atividade"}
              </Button>
              {/* Ao ocultar, o painel desmonta e o cleanup cancela a inscrição */}
              {showActivity && <ActivityPanel />}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}