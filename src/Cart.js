import ProductPreview from "./ProductPreview";
const Cart = ({ cart, setCart}) => {
    const removeCart = (id) => {
        setCart((prevItems) => prevItems.filter((item) => item.id !== id))
    }

    return (
        <div className="wishlist">
            <h1>Cart/Products/</h1>
            {cart.length === 0 && <div>No Items in Cart</div> }
            {cart.map(product => (
                <div key={product.id}>
                    <ProductPreview products={[product]} />
                    <button onClick={() => removeCart(product.id)}>Remove</button>
                </div>
            ))}
        </div>
    );
}
 
export default Cart;