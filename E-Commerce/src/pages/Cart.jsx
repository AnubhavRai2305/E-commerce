import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Cart() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/cart')
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  const changeCount = async (id, change) => {
    const res = await fetch(`http://localhost:5000/cart/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ change }),
    });
    if (!res.ok) return;
    const updated = await res.json();
    setItems(items.map((i) => (i._id === id ? updated : i)));
  };

  const removeItem = async (id) => {
    await fetch(`http://localhost:5000/cart/${id}`, { method: 'DELETE' });
    setItems(items.filter((i) => i._id !== id));
  };

  return (
    <div>
      <Link to="/home" className="btn btn-outline-secondary mb-3">
        ← Back
      </Link>
      <h2>Cart</h2>
      {items.length === 0 && <p>Cart is empty</p>}

      {items.map((item) => (
        <div key={item._id} className="mb-2">
          <span>Product {item.productId} </span>

          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => changeCount(item._id, -1)}
            disabled={item.count <= 1}
          >
            -
          </button>

          <span> {item.count} </span>

          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => changeCount(item._id, 1)}
          >
            +
          </button>

          <button
            className="btn btn-sm btn-outline-danger ms-2"
            onClick={() => removeItem(item._id)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;