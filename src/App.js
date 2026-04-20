import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import "./contact.css"
import Home from "./page/home.jsx";
import About from "./page/About.jsx";
import Contact from "./page/Contact.jsx";
import Restaurant from "./page/Restaurant.jsx";
import OrderDetails from "./page/OrderDetails.jsx";
import OrderHistory from "./page/OrderHistory.jsx";
import { CartProvider } from "./context/CartContext.jsx";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order/:orderId" element={<OrderDetails />} />
          <Route path="/orders" element={<OrderHistory />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
