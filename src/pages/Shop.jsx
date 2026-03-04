import { useState, useContext } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import { products } from "../data/products"
import { FaShoppingCart, FaHeart, FaSearch } from "react-icons/fa"
import "./Shop.css"

function Shop() {

  const { addToCart, cartItems } = useContext(CartContext)

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("default")
  const [visible, setVisible] = useState(6)

  const categories = ["All", "Pottery", "Handloom", "Woodcraft", "Painting"]

  let filteredProducts = products.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === "All" || product.category === category
    return matchSearch && matchCategory
  })

  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price)
  }

  if (sort === "high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price)
  }

  return (
    <div className="shop-page">

      {/* NAVBAR */}

      <nav className="shop-navbar">

        <h2 className="shop-logo">CraftNest</h2>

        <div className="shop-nav-links">

          <Link to="/userhome">Home</Link>

          <Link to="/cart" className="cart-icon">

            <FaShoppingCart />

            <span className="cart-count">
              {cartItems.length}
            </span>

          </Link>

        </div>

      </nav>


      {/* SEARCH + SORT */}

      <div className="shop-controls">

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search handmade crafts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>

          <option value="default">Sort</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>

        </select>

      </div>


      <div className="shop-layout">

        {/* SIDEBAR */}

        <aside className="shop-sidebar">

          <h3>Categories</h3>

          {categories.map((cat) => (

            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >

              {cat}

            </button>

          ))}

        </aside>


        {/* PRODUCT GRID */}

        <div className="shop-grid">

          {filteredProducts.slice(0, visible).map((product) => (

            <div className="shop-card" key={product.id}>

              <div className="card-image">

                <span className="badge">Trending</span>

                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>

                <FaHeart className="wishlist" />

              </div>

              <h3>{product.name}</h3>

              <p className="rating">⭐⭐⭐⭐☆</p>

              <p className="price">₹{product.price}</p>

              <button
                className="cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

            </div>

          ))}

        </div>

      </div>


      {/* LOAD MORE */}

      {visible < filteredProducts.length && (

        <button
          className="load-more"
          onClick={() => setVisible(visible + 6)}
        >

          Load More

        </button>

      )}

    </div>
  )
}

export default Shop