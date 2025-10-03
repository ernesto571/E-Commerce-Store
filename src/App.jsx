import { Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar.jsx";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import SearchResults from "./pages/SearchResults.jsx"
import Furniture from "./pages/Furniture.jsx"
import Groceries from "./pages/Groceries.jsx"
import KitchenAcessories from "./pages/KitchenAccessories.jsx"
import MobileAccessories from "./pages/MobileAccessories.jsx"
import ProductDetails from "./pages/ProductDetails.jsx"
import Cart from "./pages/Cart.jsx"
import Laptop from "./pages/Laptops.jsx"
import Smartphone from "./pages/SmartPhones.jsx"
import MenShirt from "./pages/MensShirt.jsx"
import MensShoe from "./pages/MensShoe.jsx"
import WomenDress from "./pages/WomenDress.jsx"
import WomenShoe from "./pages/WomenShoe.jsx"
import Vehicle from "./pages/Vehicle.jsx"
import Beauty from "./pages/Beauty.jsx"
import Fragrance from "./pages/Fragrance.jsx"
import Footer from "./components/Footer.jsx"

function App() {
  return (
    <div>
      <main className="main-content">
        <NavBar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/products" element={<SearchResults />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/furniture" element={<Furniture />} />
          <Route path="/groceries" element={<Groceries />} />
          <Route path="/kitchen-accessories" element={<KitchenAcessories />} />
          <Route path="/mobile-accessories" element={<MobileAccessories />} />
          <Route path="/laptops" element={<Laptop />} />
          <Route path="/smartphones" element={<Smartphone />} />
          <Route path="/mens-shirts" element={<MenShirt />} />
          <Route path="/mens-shoes" element={<MensShoe />} />
          <Route path="/womens-shoes" element={<WomenShoe />} />
          <Route path="/womens-dresses" element={<WomenDress />} />
          <Route path="/vehicle" element={<Vehicle />} />
          <Route path="/fragrances" element={<Fragrance />} />
          <Route path="/beauty" element={<Beauty />} />
          
          {/* Not found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer/>
      </main>
    </div>
  );
}

export default App;
