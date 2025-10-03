import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductDetails } from "../services/Api";
import "../css/ProductDetails.css"
import { useProductContext } from "../Contexts/ProductContext"; // <-- use your product/cart context



function ProductDetails() {
    const { id } = useParams();
    const [products, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const { addToCart } = useProductContext(); // <-- from your ProductContext
    const [added, setAdded] = useState(false);

    const handleAddCart = () => {
        addToCart(products);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500); // Hide after 1.5 sec
    };

    useEffect(() => {
        const fetchProductDetails = async () => {
            try {
                const data = await getProductDetails(id);
                setProduct(data);
            } catch (err) {
                setError("Failed to load product details.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProductDetails();
    }, [id]);

    if (loading) return <p className="search-results-msg">Loading product details...</p>;
    if (error) return <p className="err-results-msg">No product data found. Check your internet connection and try again...</p>;
    if (!products) return <p className="err-results-msg">No product data found. Try another product.</p>;

    return (
        <div className="details-page">
            <div className="product-details-page">
                <span >
                    <button className="details-back-btn" onClick={() => navigate(-1)}>← Back</button>
                    
                </span>
                
                <div className="product-details-heading">
                    <img src={products.thumbnail} alt={products.title} className="product-details-image" />
                    
                    <div className="product-info">
                        <h2 className="product-details-title">
                            {products.title}
                        </h2>
                        <p className="price-details">$ {products.price}</p>
                        <p className="rating-details"><span>RATING: </span>⭐ {products.rating}</p>

                        <button className="add-to-cart-btn" onClick={handleAddCart}>
                            {added ? "✅ Added!" : "Add to cart"}
                        </button>
                    </div>

                </div>

                <div className="other-info">
                <p className="details"><span>DESCRIPTION: </span>{products.description}</p>
                <p className="details"><span>WARRANTY: </span>{products.warrantyInformation}</p>
                <p className="details"><span>RETURN POLICY: </span>{products.returnPolicy}</p>
                <p className="details">
                    <span>DIMENSIONS: </span>
                    {products.dimensions['width']}cm x {products.dimensions['height']}cm x {products.dimensions['depth']}cm
                </p>
                <p className="details"><span>WEIGHT: </span>{products.weight} g</p>

                {/* Reviews Section */}
                <div className="review-container">
                    <h3 className="reviews-heading">CUSTOMER REVIEWS</h3>
                    {products.reviews && products.reviews.length > 0 ? (
                        products.reviews.map((review, index) => (
                            <div key={index} className="review">
                                <div className="review-content">
                                    <p><strong>{review.reviewerName}</strong> ({(review.reviewerEmail).replace('x.dummyjson','cms')})</p>
                                    <p>⭐ {review.rating}</p>
                                    <p>{review.comment}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No reviews yet.</p>
                    )}
                </div>
                </div>
            </div>    
        </div>
    );
}

export default ProductDetails;
