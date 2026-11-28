import { useEffect, useState } from "react";
import { api, errMsg } from "../api";

export default function Orders({ user }) {
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api
      .get(`/orders/user/${user.id}`)
      .then((res) => setOrders(res.data))
      .catch((err) => setMsg(errMsg(err)));
  }, [user.id]);

  return (
    <div>
      <h2>My Orders</h2>
      {msg && <p className="error">{msg}</p>}
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((o) => (
        <div className="card order" key={o.id}>
          <div className="order-head">
            <strong>Order #{o.id}</strong>
            <span>{new Date(o.orderDate).toLocaleString()}</span>
            <span className="badge">{o.status}</span>
          </div>
          <ul>
            {o.items.map((i) => (
              <li key={i.id}>
                {i.book.title} × {i.quantity} — ₹{i.price * i.quantity}
              </li>
            ))}
          </ul>
          <strong>Total: ₹{o.totalAmount}</strong>
        </div>
      ))}
    </div>
  );
}