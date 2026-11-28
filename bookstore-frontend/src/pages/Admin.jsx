import { useEffect, useState } from "react";
import { api, errMsg } from "../api";

const empty = { title: "", author: "", price: "", stock: "", categoryId: "" };

export default function Admin({ user }) {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [newCategory, setNewCategory] = useState("");
  const [msg, setMsg] = useState("");

  const loadBooks = () => {
    api.get("/books").then((res) => setBooks(res.data));
  };

  const loadCategories = () => {
    api.get("/categories").then((res) => setCategories(res.data));
  };

  useEffect(() => {
    loadBooks();
    loadCategories();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const saveBook = (e) => {
    e.preventDefault();
    const body = {
      title: form.title,
      author: form.author,
      price: Number(form.price),
      stock: Number(form.stock),
      category: { id: Number(form.categoryId) },
    };
    const request = editId
      ? api.put(`/books/${editId}?adminId=${user.id}`, body)
      : api.post(`/books?adminId=${user.id}`, body);

    request
      .then(() => {
        setMsg(editId ? "Book updated" : "Book added");
        setForm(empty);
        setEditId(null);
        loadBooks();
      })
      .catch((err) => setMsg(errMsg(err)));
  };

  const startEdit = (b) => {
    setEditId(b.id);
    setForm({
      title: b.title,
      author: b.author,
      price: b.price,
      stock: b.stock,
      categoryId: b.category ? b.category.id : "",
    });
  };

  const deleteBook = (id) => {
    api
      .delete(`/books/${id}?adminId=${user.id}`)
      .then(() => {
        setMsg("Book deleted");
        loadBooks();
      })
      .catch((err) => setMsg(errMsg(err)));
  };

  const addCategory = (e) => {
    e.preventDefault();
    api
      .post("/categories", { name: newCategory })
      .then(() => {
        setNewCategory("");
        loadCategories();
      })
      .catch((err) => setMsg(errMsg(err)));
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      {msg && <p className="info">{msg}</p>}

      <div className="card">
        <h3>Add Category</h3>
        <form onSubmit={addCategory} className="inline-form">
          <input
            placeholder="Category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            required
          />
          <button type="submit">Add</button>
        </form>
      </div>

      <div className="card">
        <h3>{editId ? "Edit Book" : "Add Book"}</h3>
        <form onSubmit={saveBook} className="inline-form">
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
          <input name="author" placeholder="Author" value={form.author} onChange={handleChange} required />
          <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
          <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} required />
          <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button type="submit">{editId ? "Update" : "Add"}</button>
          {editId && (
            <button
              type="button"
              className="danger"
              onClick={() => {
                setEditId(null);
                setForm(empty);
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>₹{b.price}</td>
              <td>{b.stock}</td>
              <td>{b.category ? b.category.name : ""}</td>
              <td>
                <button onClick={() => startEdit(b)}>Edit</button>{" "}
                <button className="danger" onClick={() => deleteBook(b.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}