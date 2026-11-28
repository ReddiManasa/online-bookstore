import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, errMsg } from "../api";

export default function Cart({ user }) {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const load = () => {
    api
      .get(`/cart/${user.id}`)
      .then((res) => setItems(res.data))
      .catch((err) => setMsg(errMsg(err)));
  };

  useEffect(() => {
    load();
  }, []);

  const removeItem = (id) => {
    api
      .delete(`/cart/item/${id}`)
      .then(load)
      .catch((err) => setMsg(errMsg(err)));
  };

  const placeOrder = () => {
    api
      .post(`/orders/place/${user.id}`)
      .then(() => navigate("/orders"))
      .catch((err) => setMsg(errMsg(err)));
  };

  const total = items.reduce((sum, i) => sum + i.book.price * i.quantity, 0);

  return (
    <div>
      <h2>My Cart</h2>
      {msg && <p className="error">{msg}</p>}
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Book</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id}>
                  <td>{i.book.title}</td>
                  <td>₹{i.book.price}</td>
                  <td>{i.quantity}</td>
                  <td>₹{i.book.price * i.quantity}</td>
                  <td>
                    <button className="danger" onClick={() => removeItem(i.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Total: ₹{total}</h3>
          <button onClick={placeOrder}>Place Order</button>
        </>
      )}
    </div>
  );
}