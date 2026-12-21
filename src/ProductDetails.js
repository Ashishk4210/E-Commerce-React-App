import { useParams } from "react-router";

const ProductDetails = () => {
    const {id} = useParams();
    return (
        <div className="product-details">
            <h1>This is product details page {id}</h1>

        </div>
    );
}
 
export default ProductDetails;