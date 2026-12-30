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

test('groups items by seller and totals the cart', () => {
  const { groupBySeller, cartTotal } = require('./cart');
  addToCart({ ...product, seller: 's1', sellerName: 'Ann' });
  addToCart({ ...product, _id: 'p2', seller: 's1', sellerName: 'Ann', resalePrice: 5 });
  addToCart({ ...product, _id: 'p3', seller: 's2', sellerName: 'Bob' });
  const groups = groupBySeller(getCart());
  expect(groups.map((group) => [group.name, group.items.length])).toEqual([['Ann', 2], ['Bob', 1]]);
  expect(cartTotal(getCart())).toBe(45);
});

test('keeps carts saved before sellers were stored', () => {
  const { groupBySeller } = require('./cart');
  localStorage.setItem('cart', JSON.stringify([{ _id: 'old', name: 'Old', resalePrice: 3, quantity: 1 }]));
  expect(groupBySeller(getCart())[0].name).toBe('Other sellers');
});
