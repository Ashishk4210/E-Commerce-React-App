import ProductPreview from "../components/ProductPreview";

const Wishlist = ({wishlist, setWishlist}) => {
    const removeWishlist = (id) => {
        setWishlist((prevItems) => prevItems.filter((item) => item.id !== id))
    }

    

    return (
        <div className="product-list">
            <h1>WishList/Products/</h1>
            {wishlist.length === 0 && <div>No Items in Wishlist</div> }
            {wishlist.map(product => (
                <div key={product.id}>
                    <ProductPreview product={product} />
                    <button onClick={() => removeWishlist(product.id)}>Remove</button>
                </div>
            ))}
        </div>
    );
}
 
export default Wishlist;