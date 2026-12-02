import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export default function LoanPanel({ loans, onGiveBack }) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <h2 className="font-semibold">Meus empréstimos</h2>

        {loans.length === 0 ? (
          <p className="text-sm text-slate-500">Nenhum livro emprestado.</p>
        ) : (
          <ul className="space-y-2">
            {loans.map((book) => (
              <li key={book.id} className="flex items-center justify-between gap-2 text-sm">
                <span>{book.title}</span>
                <Button size="sm" variant="outline" onClick={() => onGiveBack(book)}>
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}