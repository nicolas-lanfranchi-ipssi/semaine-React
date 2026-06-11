import { useState } from "react";
import searchForBooks from "../Services/openLibraryService";
import { Link } from "react-router";
import BookCard from "../Components/bookCard";

const PageRechercheLivre = () => {
  const [inputValue, setInputValue] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [page, setPage] = useState(1);

  const searchBook = async () => {
    const data = await searchForBooks(inputValue, 1);
    setSearchResult(data.docs);
    setPage(1);
  };

  const nextPage = async () => {
    const newPage = page + 1;
    setPage(newPage);

    const data = await searchForBooks(inputValue, newPage);
    setSearchResult(data.docs);
  };

  const prevPage = async () => {
    const newPage = Math.max(1, page - 1);
    setPage(newPage);

    const data = await searchForBooks(inputValue, newPage);
    setSearchResult(data.docs);
  };

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Rechercher un livre</h1>

      <div className="flex gap-3 mb-6">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
        />

        <button onClick={searchBook} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Rechercher
        </button>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {searchResult.map((book) => (
          <li key={book.key}>
            <Link to={`/livre/${book.key.replace("/works/", "")}`} className="block hover:scale-105 transition-transform">
              <BookCard book={book} />
            </Link>
          </li>
        ))}
      </ul>
      {searchResult.length > 0 && (
        <div className="flex justify-center items-center gap-4 mt-8">
            <button onClick={prevPage} disabled={page === 1} className="bg-gray-200 px-4 py-2 rounded-lg disabled:opacity-50">
            Précédent
            </button>
            <span className="font-semibold">Page {page}</span>
            <button onClick={nextPage} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Suivant
            </button>
        </div>
      )}
    </main>
  );
};

export default PageRechercheLivre