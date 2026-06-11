import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import BookCard from "../Components/bookCard";

const BookShow = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      const res = await fetch(
        `https://openlibrary.org/works/${id}.json`
      );
      const data = await res.json();

      const formatted = {
        title: data.title,
        cover_i: data.covers?.[0],
        author_name: data.authors?.map(a => a.author?.key) || [],
        first_publish_year: data.first_publish_date,
        description:
          typeof data.description === "string"
            ? data.description
            : data.description?.value,
      };

      setBook(formatted);
    };

    fetchBook();
  }, [id]);

  if (!book) return <p>Chargement...</p>;

  return <BookCard book={book} />;
};
export default BookShow;