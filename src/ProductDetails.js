import { useNavigate, useParams } from "react-router";
import useFetch from "./useFetch";
import Wishlist from "./Wishlist";

const ProductDetails = ({ wishlist, cart, setCart , setWishlist }) => {
    const nav = useNavigate();
    const {id} = useParams();
    const { data: product, isPending, error } =  useFetch('https://fakestoreapi.com/products/'+id);
    const handleWishlist = (newItem) => {
        if(!(wishlist.some(item => item.id === newItem.id))){
            setWishlist((prevItems) => [...prevItems, newItem])
            nav('/wishlist');
        }
        else{
            nav('/wishlist');
        }
    }
    const handleCart = (newItem) => {
        if(!(cart.some(item => item.id === newItem.id))){
            setCart((prevItems) => [...prevItems, newItem])
            nav('/cart');
        }
        else{
            nav('/cart');
        }
    }


    
    return (
        <div className="product-details">
            {isPending && <div>Loading...</div> }
            {error && <div>{error}</div> }
            {product && <div className="details">
                <img src={product.image} alt={product.title} />
                    <div>
                        <p className="category">Products/ {product.category}</p>
                        <h1>{product.title}</h1>            
                        <p>{product.description}</p>
                        <p>${product.price}</p>
                        <p>Rating: {product.rating.rate}</p>
                        <p>Rated by {product.rating.count} users</p>
                        <button onClick={() => handleWishlist({
                            id: product.id,
                            title: product.title,
                            price: product.price,
                            image: product.image
                        })}>Add to WishList</button>
                        <button onClick={() => handleCart({
                            id: product.id,
                            title: product.title,
                            price: product.price,
                            image: product.image
                        })}>Add to Cart</button>
                    </div>
            </div> }
        </div>
    );
}
 
export default ProductDetails;