// The cart lives in the browser. Only the product id and the quantity matter to the
// server, which looks the price up itself when the order is placed. The other fields
// are kept so the cart page can show the item and group it by seller.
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
            location: product.location,
            resalePrice: product.resalePrice,
            sellerId: product.seller,
            sellerName: product.sellerName,
            sellerEmail: product.sellerEmail,
            stock: product.quantity,
            quantity: 1,
        });
    }
    save(items);
};

export const setCart = save;

export const clearCart = () => save([]);

// Items from a cart saved before the seller was stored fall under "Other sellers".
export const groupBySeller = (items) => {
    const groups = new Map();
    items.forEach((item) => {
        const key = item.sellerId || 'unknown';
        if (!groups.has(key)) {
            groups.set(key, { key, name: item.sellerName || 'Other sellers', email: item.sellerEmail, items: [] });
        }
        groups.get(key).items.push(item);
    });
    return [...groups.values()];
};

export const cartTotal = (items) =>
    Math.round(items.reduce((sum, item) => sum + item.resalePrice * item.quantity, 0) * 100) / 100;
