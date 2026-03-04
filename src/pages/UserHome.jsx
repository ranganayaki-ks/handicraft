import { Link } from "react-router-dom"
import "./UserHome.css"

function UserHome() {
  return (
    <div className="user-home">

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          <span>CraftNest</span>
        </div>

        <ul className="nav-links">
          <li><Link to="/userhome">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="#">Categories</Link></li>
          <li><Link to="#">Artisans</Link></li>
          <li><Link to="/cart">Cart</Link></li>
        </ul>

        <div className="nav-buttons">
          <Link to="/" className="logout-btn">Logout</Link>
        </div>

      </nav>


      {/* MAIN CONTENT */}
      <div className="user-home-content">

        <h1>Welcome to CraftNest</h1>

        <p>
          Explore beautiful handmade crafts directly from talented artisans.
        </p>

        <Link to="/shop" className="shop-btn">
          Start Shopping →
        </Link>

      </div>

    </div>
  )
}

export default UserHome