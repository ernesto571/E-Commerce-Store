// NavBar.jsx
import { FaSearch, FaShoppingCart, FaStore, FaUser } from 'react-icons/fa';
import { useState } from "react";
import "../css/NavBar.css";
import { useNavigate } from "react-router-dom";
import { useProductContext } from "../Contexts/ProductContext"; // ✅ Import context

function NavBar() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");


    const { cart } = useProductContext(); // ✅ Get cart from context

    // Calculate total quantity
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    };

    return (
        <nav className="main-content">
            <div>
                <form onSubmit={handleSearch} className='search-form'>
                    <h3 className='store-name' onClick={() => navigate('/')}>
                        <FaStore /> CMS
                    </h3>
                    <div className='search'>
                        <input
                            type="text"
                            placeholder="Search for products, brands or categories..."
                            className="search-input"
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="search-btn">
                            <FaSearch size={13} color='white' /> Search
                        </button>
                    </div>

                    {/* ✅ Cart button with badge */}
                    <button className='cart-btn' onClick={() => navigate('/cart')} type='button'>
                        <FaShoppingCart /> My cart
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </button>

                    
                </form>

                
           

                <div className='category-card'>
                    <button className='card-btn' onClick={() => navigate('/furniture')}>Furniture</button>
                    <button className='card-btn' onClick={() => navigate('/groceries')}>Groceries</button>
                    <button className='card-btn' onClick={() => navigate('/kitchen-accessories')}>Kitchen Accessories</button>
                    <button className='card-btn' onClick={() => navigate('/mobile-accessories')}>Mobile Accessories</button>
                    <button className='card-btn' onClick={() => navigate('/laptops')}>Laptops</button>
                    <button className='card-btn' onClick={() => navigate('/smartphones')}>Smartphones</button>
                    <button className='card-btn' onClick={() => navigate('/mens-shirts')}>Men's Shirts</button>
                    <button className='card-btn' onClick={() => navigate('/mens-shoes')}>Men's Shoes</button>
                    <button className='card-btn' onClick={() => navigate('/womens-dresses')}>Women's Dresses</button>
                    <button className='card-btn' onClick={() => navigate('/womens-shoes')}>Women's Shoes</button>
                    <button className='card-btn' onClick={() => navigate('/vehicle')}>Vehicle</button>
                    <button className='card-btn' onClick={() => navigate('/fragrances')}>Fragrances</button>
                    <button className='card-btn' onClick={() => navigate('/beauty')}>Beauty</button>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;
