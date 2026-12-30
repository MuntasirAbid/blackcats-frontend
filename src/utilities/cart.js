// The cart lives in the browser. Only the product id and the quantity matter to the
// server, which looks the price up itself when the order is placed.
const KEY = 'cart';

export const getCart = () => JSON.parse(localStorage.getItem(KEY)) || [];

const save = (items) => {
    localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new Event('cart-updated'));
};

export const addToCart = (product) => {
    const items = getCart();
    const existing = items.find((item) => item._id === product._id);

    if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, product.quantity);
        existing.stock = product.quantity;
    } else {
        items.push({
            _id: product._id,
            name: product.name,
            img: product.img,
            resalePrice: product.resalePrice,
            stock: product.quantity,
            quantity: 1,
        });
    }
    save(items);
};

export const setCart = save;

export const clearCart = () => save([]);
