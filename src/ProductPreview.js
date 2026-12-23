import { Link } from "react-router";
const ProductPreview = ({products}) => {
    return (
        <div className="product-preview">
            {products.map(product => (
                    <div className="product-preview" key={product.id}>
                        <Link to={'/products/'+ product.id}><img src={product.image} alt={product.title} /></Link>
                        <h3>{ product.title }</h3>
                        <p>${ product.price }</p>
                    </div>
                ))
                }
        </div>
    );
}
 
export default ProductPreview;