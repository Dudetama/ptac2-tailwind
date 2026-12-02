import BookCard from "./BookCard";

export default function BookGrid({ books, activeGenre, loans, onLend }) {
  // Filtra pelo gênero que veio por props
  const visibleBooks =
    activeGenre === "Todos" ? books : books.filter((book) => book.genre === activeGenre);

  return (
    // Mobile-first: 1 coluna, depois 2 (sm), depois 3 (md)
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {visibleBooks.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isLoaned={loans.some((loan) => loan.id === book.id)}
          onLend={onLend}
        />
      ))}
    </div>
  );
}