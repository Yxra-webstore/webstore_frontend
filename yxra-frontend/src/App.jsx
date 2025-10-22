import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Homepage from "./components/Homepage";
import { Routes, Route, useLocation } from "react-router-dom";
import ShopAll from "./components/pages/ShopAll";
import FavouriteStores from "./components/pages/FavouriteStores";
import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";
import ProductPage from "./components/pages/ProductPage";
function App() {
  const { pathname } = useLocation();
  const hideHeaderOnly = pathname === "/login" || pathname === "/signup";
  return (
    <>
      {!hideHeaderOnly && <Header />}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/shop" element={<ShopAll />} />
        <Route path="/brands" element={<FavouriteStores />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
  <Footer />
    </>
  );
}

export default App;
