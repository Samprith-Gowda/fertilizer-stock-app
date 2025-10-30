import logo from './logo.svg';
import './App.css';

import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", category: "", quantity: 0, price: 0, supplier: "" });

  useEffect(() => {
    axios.get("http://localhost:5000/api/products").then(res => setProducts(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/products", form);
    setForm({ name: "", category: "", quantity: 0, price: 0, supplier: "" });
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Fertilizer Stock Manager</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
        <input placeholder="Quantity" type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} />
        <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
        <input placeholder="Supplier" value={form.supplier} onChange={e => setForm({...form, supplier: e.target.value})} />
        <button type="submit">Add Product</button>
      </form>

      <h3>Current Stock</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr><th>Name</th><th>Category</th><th>Quantity</th><th>Price</th><th>Supplier</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.quantity}</td>
              <td>{p.price}</td>
              <td>{p.supplier}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
