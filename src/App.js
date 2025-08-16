import './App.css';
import Nav from './LayOut/Nav';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home1 from './Home/Home1';
import About from './pages/About';
import { Contact } from './pages/Contact';
import { Shop } from './pages/Shop';
import Footer from './LayOut/Footer';
import ProductDetail from './components/ProductDetail/ProductDetail';
import Cart from './components/Cart/Cart';
import { CartProvider } from './components/CartContext/CartContext'; // Ensure correct path
import { ToastContainer } from "react-toastify";// Fixed import
import GetInTouch from "./components/GetInTouch/GetInTouch";
import CheckoutPage from "./components/Checkout/Checkout";
import LoginRegister from "./components/LoginRegister/LoginRegister";

function App() {
  return (
    <CartProvider>
      <Router>
        <Nav />
        <Routes>
          <Route exact path="/" element={<Home1 />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<GetInTouch  />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/components/ProductDetail/:id" element={<ProductDetail />} /> 
          <Route path="/cart" element={<Cart />} /> 
          <Route path="/Checkout" element={<CheckoutPage />} />
          <Route path="/LoginRegister" element={<LoginRegister />} />
          <Route path="/get-in-touch" element={<GetInTouch />} />
        </Routes>
        <Footer />
      </Router>
      <ToastContainer />
    </CartProvider>
  );
}

export default App;
