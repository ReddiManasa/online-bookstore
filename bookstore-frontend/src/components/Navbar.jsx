import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">📚 Online Book Store</Link>
      <div className="nav-links">
        <Link to="/">Books</Link>
        {user && <Link to="/cart">Cart</Link>}
        {user && <Link to="/orders">My Orders</Link>}
        {user && user.role === "ADMIN" && <Link to="/admin">Admin</Link>}
        {user ? (
          <>
            <span className="hello">Hi, {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}