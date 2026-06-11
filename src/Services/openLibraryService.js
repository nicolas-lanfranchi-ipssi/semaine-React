const searchForBooks = async (recherche, page = 1) => {
  const response = await fetch(`https://openlibrary.org/search.json?q=${recherche}&page=${page}`);
  const data = await response.json();
  return data;
};

export default searchForBooks;