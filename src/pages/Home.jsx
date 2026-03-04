import { Link } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import "./Home.css"
import { products } from "../data/products"

import heroimage from "../assets/landingpage-image.jpg"
import pottery from "../assets/pottery.jpg"
import handloom from "../assets/handloom.jpg"
import woodcraft from "../assets/woodcraft.jpg"
import painting from "../assets/painting.jpg"

import handcraftclaypot from "../assets/Handcrafted-claypot.jpg"
import handloomSaree from "../assets/sarees.jpg"
import woodcraftdecor from "../assets/WoodenCarvedDecor.jpg"
import folkpainting from "../assets/indianfolkpainting.jpg"

function Home() {

  const { cart, addToCart } = useContext(CartContext)

  return (
    <div className="landing">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <span>CraftNest</span>
        </div>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#categories">Explore</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#why">Why CraftNest</a></li>
        </ul>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="signup-btn">Sign Up</Link>

          {/* CART BUTTON */}
          
        </div>
      </nav>


      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-left">
          <div className="tag">AUTHENTIC INDIAN CRAFTS</div>

          <h1>
            Timeless Art,
            <span className="highlight"> Handcrafted</span>
            <br /> with Love.
          </h1>

          <p>
            Discover a curated collection of exquisite handicrafts directly
            from talented Indian artisans.
          </p>

          <div className="hero-buttons">

            <Link to="/shop" className="primary-btn">
              Shop Collection →
            </Link>

            <a href="#why" className="outline-btn">
              Meet the Artisans
            </a>

          </div>
        </div>

        <div className="hero-right">
          <div className="image-card">
            <img src={heroimage} alt="Artisan" />
          </div>
        </div>

      </section>


      {/* FEATURED CATEGORIES */}
      <section id="categories" className="categories-section">
        <h2>Explore Our Categories</h2>

        <div className="category-grid">

          <div className="category-card">
            <img src={pottery} alt="Pottery" />
            <h3>Pottery</h3>
          </div>

          <div className="category-card">
            <img src={handloom} alt="Handloom" />
            <h3>Handloom</h3>
          </div>

          <div className="category-card">
            <img src={woodcraft} alt="Wood Craft" />
            <h3>Wood Crafts</h3>
          </div>

          <div className="category-card">
            <img src={painting} alt="Paintings" />
            <h3>Paintings</h3>
          </div>

        </div>
      </section>


      {/* FEATURED PRODUCTS */}
      <section id="products" className="products-section">

        <h2>Featured Products</h2>

        <div className="product-grid">

          {products.map((product) => (

            <Link
              to={`/product/${product.id}`}
              className="product-card"
              key={product.id}
            >

              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p className="price">₹{product.price}</p>

              <button
                className="cart-btn"
                onClick={(e) => {
                  e.preventDefault()
                  addToCart(product)
                }}
              >
                Add to Cart
              </button>

            </Link>

          ))}

        </div>

      </section>


      {/* WHY CHOOSE US */}
      <section id="why" className="why-section">

        <h2>Why Choose CraftNest?</h2>

        <div className="why-grid">

          <div className="why-card">
            <h3>🎨 100% Handmade</h3>
            <p>Every product is crafted with love by skilled Indian artisans.</p>
          </div>

          <div className="why-card">
            <h3>🤝 Direct From Artisans</h3>
            <p>No middlemen. Support local creators directly.</p>
          </div>

          <div className="why-card">
            <h3>🔐 Secure Payments</h3>
            <p>Safe and trusted payment methods with full encryption.</p>
          </div>

          <div className="why-card">
            <h3>🚚 Nationwide Delivery</h3>
            <p>Fast and reliable shipping across India.</p>
          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-grid">

          <div className="footer-brand">
            <h2>CraftNest</h2>
            <p>Celebrating Indian craftsmanship and empowering local artisans.</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#categories">Explore</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#why">Why CraftNest</a></li>
            </ul>
          </div>

          <div>
            <h4>Customer Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Track Order</li>
              <li>Returns</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h4>Connect With Us</h4>
            <p>Instagram</p>
            <p>Facebook</p>
            <p>Twitter</p>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 CraftNest. All Rights Reserved.
        </div>

      </footer>

    </div>
  )
}

export default Home