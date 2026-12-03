import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  const addToCart = async () => {
    const res = await fetch('http://localhost:5000/addtocart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: String(product.id), count: 1 }),
    });
    const data = await res.json();
    alert('Added to cart. Count: ' + data.item.count);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <Link to="/home" className="btn btn-outline-secondary mb-3">
        ← Back
      </Link>
      <Link to="/cart" className="btn btn-outline-primary mb-3 ms-2">
        Cart
      </Link>
      <div className="row">
        <div className="col-md-5 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{ maxHeight: '400px' }}
          />
        </div>
        <div className="col-md-7">
          <h3>{product.title}</h3>
          <p className="text-muted text-capitalize">{product.category}</p>
          <h4>${product.price}</h4>
          <p>{product.description}</p>
          <button className="btn btn-success" onClick={addToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;