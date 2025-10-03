import { useEffect, useState } from "react";
import { getProductsByCategory } from "../services/Api";
import ItemCard from "../components/ItemCard.jsx";
import { useNavigate } from "react-router-dom";
import "../css/Category.css"


function Laptop(){
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate()

    useEffect(() => {
        const fetchLaptop = async () => {
            setLoading(true)
            try {
                const laptop = await getProductsByCategory("laptops")
                setProducts(laptop);
                setError(null);
            } catch (err) {
                console.error("❌ Error loading :", err);
                setError("Failed toload products.")
            } finally {
                setLoading(false)
            }
        };

        fetchLaptop()
    },[]);

    if (loading) return <p className="loading-caegory-msg">Loading Products...</p>;
    if (error) return <p className="category-error-msg">Failed to load products. Check your intenet connection and try again.</p>;

    return(
        <div className="category-results-page">
            <span className="category-heading">
                <button className="category-back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h2>
                    LAPTOPS
                </h2>
            </span>

            <div className="category-results-grid">
                {products.length > 0? (
                    products.map((product) => (
                        <ItemCard products={product} key={product.id} />
                    ))
                ): (
                    <p className="error-msg">Failed to load products.</p>
                )}
            
            </div>
        </div>
    )
}
export default Laptop