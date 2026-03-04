import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ProductDetails from "./pages/ProductDetails"
import Shop from "./pages/Shop"
import Cart from "./pages/Cart"
import UserHome from "./pages/UserHome"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing Page (Before Login) */}
        <Route path="/" element={<Home />} />

        {/* Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Dashboard (After Login) */}
        <Route path="/userhome" element={<UserHome />} />

        {/* Shop Pages */}
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* Cart Page */}
        <Route path="/cart" element={<Cart />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App