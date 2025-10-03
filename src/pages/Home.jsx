import { useEffect, useState} from "react"
import ItemCard from "../components/ItemCard"
import { getTrendingProducts, getNewArrivals, getDiscountedProducts } from "../services/Api"
import "../css/Home.css"
import ItemCard2 from "../components/ItemCard2"




function Home(){
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    const [trendingProducts, setTrendingProduct] = useState([])

    useEffect(() => {
        // ✅ simulate data fetching delay
        const timer = setTimeout(() => {
          localStorage.removeItem("redirectAfterLogin");
        }, 1500); // 1.5 sec delay, you can adjust
    
        return () => clearTimeout(timer);
      }, []);

    useEffect(() =>{
        const loadTrendingProducts = async () =>{
            try{
                const trendingProducts = await getTrendingProducts()
                setTrendingProduct(trendingProducts)
            } catch (err){
                console.log(err)
                setError("Failed to load products...   Check your internet connnection and try again.")
            } finally{
                setLoading(false)
            }
        }

        loadTrendingProducts()
        
    }),[]

    const [newArrivals, setNewArrivals] = useState([])

    useEffect(() => {
        const loadNewArrivals = async () =>{
            try{
                const newArrivals = await getNewArrivals()
                setNewArrivals(newArrivals)
            } catch (err){
                console.log(err)
                setError("Failed to load products...   Check your internet connnection and try again.")
            } finally {
                setLoading(false)
            }
        }

        loadNewArrivals()
        
    }) ,[]

    const [discountedProducts, setDiscountedProduct] = useState([])

    useEffect(() =>{
        const loadDiscountedProducts = async() =>{
            try{
                const discountedProducts = await getDiscountedProducts()
                setDiscountedProduct(discountedProducts)
            }
            catch (err){
                console.log(err)
                setError("Failed to load products...   Check your internet connnection and try again.")
            } finally {
                setLoading(false)
            }
        }
        loadDiscountedProducts()

    }),[]

    //  const trendingProduct = [
    //     {id: 1, title: "Essence Mascara Lash Princess",price:13, rating: 3.5, },
    //     {id: 2, title: "Powder Canister", price:20, rating: 4.5, },
    //     {id: 3, title: "Eyeshadow Palette with Mirror", price:15, rating: 3, },
    // ]

    return(
        <div className="home">
            <h3 className="heading">CMS – Shop Smart, Live Better</h3>
            <h3 className="header-title">🏆  TOADAY'S DEALS </h3>
            {error && <div className="error-msg">{error}</div>}

            {loading ? (
                <div className="loading-msg">Loading...</div>
            ):
            (<div className="product-grid">
                {trendingProducts.map((trendingProduct) =>(
                    <ItemCard products={trendingProduct} key={trendingProduct.id}/>
                ))}
            </div>)}

            <h3 className="header-title2">🆕 NEW ARRIVALS</h3>
            {error && <div className="error-msg">{error}</div>}

            {loading ? (
                <div className="loading-msg">Loading...</div>
            ):
            (<div className="product-grid">
                {newArrivals.map((newArrival) =>(
                    <ItemCard products={newArrival} key={newArrival.id}/>
                ))}
            </div>)}

            <h3 className="header-title2">💸 DISCOUNTED PRODUCTS</h3>
            {error && <div className="error-msg">{error}</div>}

            {loading ? (
                <div className="loading-msg">Loading...</div>
            ):
            (<div className="product-grid">
                {discountedProducts.map((discountedProduct) =>(
                    <ItemCard2 products={discountedProduct} key={discountedProduct.id}/>
                ))}
            </div>)}


        </div>
    )
}
export default Home