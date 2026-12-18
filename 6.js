// Original shopping cart
const cart = [
    { id: 1, name: "T-Shirt", quantity: 2, price: 500 },
    { id: 2, name: "Jeans", quantity: 1, price: 1000 },
    { id: 3, name: "Shoes", quantity: 1, price: 1500 }
];

// 1. ADD a new product using spread
const addProduct = (oldCart, product) => {
    return [...oldCart, product];
};

// 2. INCREMENT product quantity using map
const incrementProduct = (oldCart, productId) => {
    return oldCart.map(item =>
        item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
    );
};

// 3. REMOVE a product using filter
const removeProduct = (oldCart, productId) => {
    return oldCart.filter(item => item.id !== productId);
};

// Perform operations
const cartAfterAdd = addProduct(cart, {
    id: 4,
    name: "Cap",
    quantity: 1,
    price: 300
});

const cartAfterIncrement = incrementProduct(cartAfterAdd, 1);

const cartAfterRemove = removeProduct(cartAfterIncrement, 2);

// Display results
const result = `
ORIGINAL CART:
${JSON.stringify(cart, null, 2)}

AFTER ADD:
${JSON.stringify(cartAfterAdd, null, 2)}

AFTER INCREMENT:
${JSON.stringify(cartAfterIncrement, null, 2)}

AFTER REMOVE:
${JSON.stringify(cartAfterRemove, null, 2)}

PROOF - ORIGINAL CART NOT CHANGED:
${JSON.stringify(cart, null, 2)}

Original cart unchanged:
${cart[0].quantity === 2 &&
  cart.length === 3 &&
  !cart.some(item => item.id === 4)}
`;

document.getElementById("output").textContent = result;

console.log("Original Cart:", cart);
console.log("After Add:", cartAfterAdd);
console.log("After Increment:", cartAfterIncrement);
console.log("After Remove:", cartAfterRemove);

console.log(
    "Original Cart Unchanged:",
    cart[0].quantity === 2 &&
    cart.length === 3 &&
    !cart.some(item => item.id === 4)
);