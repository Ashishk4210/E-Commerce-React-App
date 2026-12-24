import ProductPreview from "../components/ProductPreview";
import useFetch from "../components/useFetch";
import { useParams } from "react-router";

const Products = () => {
    const { category } = useParams();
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
            <div className="preview">
                {products && products.map(product => <ProductPreview product={product} />)}
            </div>
        </div>
    );
}
export default Products;