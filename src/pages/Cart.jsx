import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext)

  const totalPrice = cart.reduce((total, item) => total + item.price, 0)

  return (
    <div style={{ padding: "40px" }}>

      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/shop">Go Shopping</Link>
        </p>
      ) : (
        <div>

          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                marginBottom: "20px",
                borderBottom: "1px solid #ddd",
                paddingBottom: "10px"
              }}
            >

              <img
                src={item.image}
                alt={item.name}
                style={{ width: "100px", borderRadius: "10px" }}
              />

              <div style={{ flex: 1 }}>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: "#C65D3B",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>

            </div>
          ))}

          <h2>Total: ₹{totalPrice}</h2>

        </div>
      )}

    </div>
  )
}

export default Cart