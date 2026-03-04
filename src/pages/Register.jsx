import { useState } from "react"
import { Link } from "react-router-dom"
import "./Auth.css"

function Register() {
  const [type, setType] = useState("I Want To Buy")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Register Type:", type)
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
          <h1>Join CraftNest</h1>
          <p>
            Whether you're a collector or a master of traditional crafts,
            there's a place for you here.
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

          <h2>Create Account</h2>
          <p className="sub-text">Join our marketplace today.</p>

          {/* ROLE TOGGLE */}
          <div className="role-toggle">
            {["I Want To Buy", "I Want To Sell"].map((r) => (
              <button
                type="button"
                key={r}
                className={type === r ? "active" : ""}
                onClick={() => setType(r)}
              >
                {r}
              </button>
            ))}
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="input-group">
                <label>First Name</label>
                <input type="text" required />
              </div>

              <div className="input-group">
                <label>Last Name</label>
                <input type="text" required />
              </div>

            </div>

            <div className="input-group">
              <label>Email Address</label>
              <input type="email" required />
            </div>

            <div className="input-group">
              <label>Phone Number</label>
              <input type="tel" required />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input type="password" required />
            </div>

            <button type="submit" className="primary-btn">
              Create Account →
            </button>

          </form>

          <p className="switch-text">
            Already have an account?{" "}
            <Link to="/login">Sign In</Link>
          </p>

        </div>
      </div>

    </div>
  )
}

export default Register