import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ItemCard from "../components/ItemCard";
import { searchProducts } from "../services/Api";
import "../css/SearchResults.css"


function SearchResults() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate()

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search");

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const results = await searchProducts(searchQuery);
        console.log("Search results:", results.products); // ✅ Log the array
        setProducts(results.products); // ✅ store only the array
        setError(null);
      } catch (err) {
        console.error("❌ Error fetching search results:", err);
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    if (searchQuery) fetchSearchResults();
  }, [searchQuery]);

  if (loading) return <p className="search-results-msg">Loading search results...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="search-results-page">
        <span className="search-results-heading">
            <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
            <h2 className="search-results-title">
                Search Results for: "{searchQuery}"
            </h2>
        </span>

      
      <div className="search-results-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <ItemCard products={product} key={product.id} />
          ))
        ) : (
          <p className="search-result-error-msg">No product found for that search.</p>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
