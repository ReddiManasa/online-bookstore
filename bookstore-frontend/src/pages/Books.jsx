import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, errMsg } from "../api";

export default function Books({ user }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const load = (title = "") => {
    const url = title
      ? `/books/search?title=${encodeURIComponent(title)}`
      : "/books";
    api
      .get(url)
      .then((res) => setBooks(res.data))
      .catch((err) => setMsg(errMsg(err)));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load(search);
  };

  const addToCart = (bookId) => {
    if (!user) {
      navigate("/login");
      return;
    }
    api
      .post(`/cart/add?userId=${user.id}&bookId=${bookId}&quantity=1`)
      .then(() => setMsg("Added to cart"))
      .catch((err) => setMsg(errMsg(err)));
  };

  return (
    <div>
      <h2>Books</h2>
      <form onSubmit={handleSearch} className="search-bar">
        <input
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {msg && <p className="info">{msg}</p>}
      <div className="grid">
        {books.map((b) => (
          <div className="card" key={b.id}>
            <h3>{b.title}</h3>
            <p>by {b.author}</p>
            <p className="muted">{b.category ? b.category.name : ""}</p>
            <p className="price">₹{b.price}</p>
            <p className="muted">
              {b.stock > 0 ? `${b.stock} in stock` : "Out of stock"}
            </p>
            <button disabled={b.stock <= 0} onClick={() => addToCart(b.id)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      {books.length === 0 && <p>No books found.</p>}
    </div>
  );
}