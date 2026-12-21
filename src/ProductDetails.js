import { useParams } from "react-router";
import useFetch from "./useFetch";

const ProductDetails = () => {
    const {id} = useParams();
    const { data: product, isPending, error } =  useFetch('https://fakestoreapi.com/products/'+id);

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
                    </div>
            </div> }
        </div>
    );
}
 
export default ProductDetails;