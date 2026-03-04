import { useParams } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { products } from "../data/products"
import "./ProductDetails.css"

function ProductDetails() {

  const { id } = useParams()
  const { addToCart } = useContext(CartContext)

  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return <h2>Product not found</h2>
  }

  return (
    <div className="product-page">

      <div className="product-container">

        <img src={product.image} alt={product.name} />

        <div className="product-info">

          <h1>{product.name}</h1>

          <p className="price">₹{product.price}</p>

          <p className="description">{product.description}</p>

          <button
            className="cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails