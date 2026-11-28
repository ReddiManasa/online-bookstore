import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, errMsg } from "../api";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post("/users/login", { email, password })
      .then((res) => {
        onLogin(res.data);
        navigate("/");
      })
      .catch((err) => setMsg(errMsg(err)));
  };

  return (
    <div className="card form-card">
      <h2>Login</h2>
      {msg && <p className="error">{msg}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}