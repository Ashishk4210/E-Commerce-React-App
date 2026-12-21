import useFetch from "./useFetch";
import { Link, useParams } from "react-router";
const Products = () => {
    const { category } = useParams();
    console.log(category);
    const handleURL = () => {
        if(category === 'all'){
            return 'https://fakestoreapi.com/products';
        }
        else{
            return 'https://fakestoreapi.com/products/category/'+category;
        }
    }
    const {data: products} = useFetch(handleURL());


    return (
        <div className="products">
            <h1>{category} Products/</h1>
            {products && products.map(product => (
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
 
export default Products;