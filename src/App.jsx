import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./features/cart/cartSlice";
import CartPanel from "./components/CartPanel";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  useEffect(() => {
    axios.get("https://dummyjson.com/products")
      .then(res => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load products", err);
        setError("Failed to load products. Please try again.");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div>
      <h1>Product Store</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "20px"
      }}>
        {products.map(product => {
          const inCart = cartItems.find(i => i.id === product.id);

          return (
            <div key={product.id} style={{border:"1px solid gray", padding:"10px"}}>
              <img src={product.thumbnail} width="100%" />
              <h3>{product.title}</h3>
              <p>${product.price}</p>

              <button
                onClick={() => dispatch(addToCart(product))}
                disabled={inCart}
              >
                {inCart ? "Added" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>

      <CartPanel />
    </div>
  );
}

export default App;
