import { useState } from "react";
import { emit } from "../lib/eventBus";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export default function BookCard({ book, isLoaned, onLend }) {
  // Desestruturando os dados do livro
  const { title, author, genre, pages, available } = book;
  const [message, setMessage] = useState("");

  function checkAvailability() {
    setMessage("Consultando...");

    // Promise + setTimeout simulam uma requisição lenta
    const request = new Promise((resolve) => {
      setTimeout(() => resolve(available), 1200);
    });

    request.then((result) => {
      setMessage(result ? "Disponível para empréstimo" : "Indisponível no momento");
      emit(`Consulta concluída: ${title}`);
    });
  }

  let lendLabel = "Emprestar";
  if (isLoaned) lendLabel = "Emprestado";
  else if (!available) lendLabel = "Indisponível";

  return (
    // group: permite o group-hover: nos filhos
    <Card className="group transition-shadow hover:shadow-lg">
      <CardContent className="space-y-2">
        <div className="flex h-24 items-center justify-center">
          {/* Capa placeholder: cresce quando o mouse passa no card */}
          <div className="flex h-20 w-14 items-center justify-center rounded bg-amber-600 text-2xl font-bold text-white transition-transform group-hover:scale-110">
            {title.charAt(0)}
          </div>
        </div>

        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-slate-500">{`${author} · ${genre} · ${pages} páginas`}</p>
        <p className="min-h-5 text-sm">{message}</p>

        <div className="flex gap-2">
          <Button size="sm" disabled={!available || isLoaned} onClick={() => onLend(book)}>
            {lendLabel}
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={message === "Consultando..."}
            onClick={checkAvailability}
          >
            Consultar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}