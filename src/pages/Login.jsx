import { useState } from "react"
import { Link } from "react-router-dom"
import "./Auth.css"

function Login() {
  const [role, setRole] = useState("Customer")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Selected Role:", role)
  }

  return (
    <div className="auth-page">

      {/* BACK LINK */}
      <div className="auth-header">
        <Link to="/" className="back-link">← Back to CraftNest</Link>
      </div>

      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="brand-content">
          <h1>CraftNest</h1>
          <p>
            Step into a world where every creation is a masterpiece.
            Connect with the soul of Indian craftsmanship.
          </p>

          <div className="stats">
            <div>
              <h3>5k+</h3>
              <span>Products</span>
            </div>
            <div>
              <h3>1k+</h3>
              <span>Artisans</span>
            </div>
            <div>
              <h3>50+</h3>
              <span>Regions</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="form-box">

          <h2>Welcome Back</h2>
          <p className="sub-text">
            Please enter your details to sign in.
          </p>

          {/* ROLE TOGGLE */}
          <div className="role-toggle">
            {["Customer", "Seller", "Admin"].map((r) => (
              <button
                type="button"
                key={r}
                className={role === r ? "active" : ""}
                onClick={() => setRole(r)}
              >
                {r}
              </button>
            ))}
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
            />

            <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me for 30 days</label>
            </div>

            <button type="submit" className="primary-btn">
              Sign In →
            </button>
          </form>

          <p className="switch-text">
            Don’t have an account?{" "}
            <Link to="/register">Create an account</Link>
          </p>

        </div>
      </div>

    </div>
  )
}

export default Login