import { Link } from "react-router";
const ProductPreview = ({product}) => {
    return (
        <div className="product-preview" key={product.id}>
            <Link to={'/products/'+ product.id}><img src={product.image} alt={product.title} /></Link>
            <h3>{ product.title }</h3>
            <p>${ product.price }</p>
        </div>
    );
}
 
export default ProductPreview;