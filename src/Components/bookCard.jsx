const BookCard = ({ book }) => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg p-4 bg-white">
      
      {book?.title && (
        <h1 className="font-bold text-lg mb-2">
          {book.title}
        </h1>
      )}

      {book?.cover_i && (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
          alt={book.title || "Couverture"}
          className="w-[200px] rounded mb-2"
        />
      )}

      {book?.author_name?.[0] && (
        <p className="text-gray-700">
          Auteur : {book.author_name[0]}
        </p>
      )}

      {book?.first_publish_year && (
        <p className="text-gray-500">
          Année : {book.first_publish_year}
        </p>
      )}
    </div>
  );
};

export default BookCard