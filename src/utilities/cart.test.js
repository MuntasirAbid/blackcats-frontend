import { addToCart, clearCart, getCart } from './cart';

const product = { _id: 'p1', name: 'Desk lamp', img: 'lamp.jpg', resalePrice: 20, quantity: 2 };

beforeEach(() => localStorage.clear());

test('adds a product to the cart once and counts further adds as quantity', () => {
  addToCart(product);
  addToCart(product);
  expect(getCart()).toHaveLength(1);
  expect(getCart()[0].quantity).toBe(2);
});

test('never lets the cart quantity pass the stock', () => {
  addToCart(product);
  addToCart(product);
  addToCart(product);
  expect(getCart()[0].quantity).toBe(2);
});

test('clearing the cart empties it', () => {
  addToCart(product);
  clearCart();
  expect(getCart()).toEqual([]);
});
