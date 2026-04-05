// ===============================
// 1. MODEL PODATAKA
// ===============================

// PRODUCTS
const product1 = {
  id: 1,
  name: "Leather Wallet",
  price: 55,
  quantity: 10,
  category: "wallet"
};

const product2 = {
  id: 2,
  name: "Leather Belt",
  price: 85,
  quantity: 5,
  category: "belt"
};

const product3 = {
  id: 3,
  name: "Leather Bag",
  price: 195,
  quantity: 2,
  category: "bag"
};

const products = [product1, product2, product3];

// USER
const user = {
  username: "bilal",
  email: "bilal@email.com",
  isLoggedIn: true
};

// CART
const cart = {
  items: [],
  totalPrice: 0
};

// ===============================
// 2. FUNKCIJE
// ===============================

// ✅ 1. isInStock
function isInStock(product, requestedQty) {
  return product.quantity >= requestedQty;
}

// ✅ 2. addToCart
function addToCart(cart, product, qty) {
  if (!isInStock(product, qty)) {
    console.log("Nema dovoljno proizvoda na stanju!");
    return;
  }

  // provjera da li već postoji u korpi
  let existingItem = cart.items.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: qty
    });
  }

  product.quantity -= qty;
  console.log("Proizvod dodat u korpu!");
}

// ✅ 3. calculateTotal
function calculateTotal(cart) {
  let total = 0;

  for (let item of cart.items) {
    total += item.price * item.quantity;
  }

  return total;
}

// ✅ 4. removeFromCart
function removeFromCart(cart, productId) {
  let index = cart.items.findIndex(item => item.id === productId);

  if (index === -1) {
    console.log("Proizvod nije pronađen u korpi!");
    return;
  }

  let removedItem = cart.items[index];

  // BONUS: vraćanje na stanje
  let product = products.find(p => p.id === productId);
  if (product) {
    product.quantity += removedItem.quantity;
  }

  cart.items.splice(index, 1);
  console.log("Proizvod uklonjen iz korpe!");
}

// ✅ 5. getCheapProducts (arrow)
const getCheapProducts = (products, limit) => {
  return products.filter(p => p.price < limit);
};

// ✅ 6. getProductsByCategory (anonimna)
function getProductsByCategory(products, category) {
  return products.filter(function(p) {
    return p.category === category;
  });
}

// ===============================
// 3. TEST SEKCIJA
// ===============================

console.log("=== TEST isInStock ===");
console.log(isInStock(product1, 5)); // true
console.log(isInStock(product2, 10)); // false

console.log("=== TEST addToCart ===");
addToCart(cart, product1, 2);
addToCart(cart, product2, 1);
addToCart(cart, product3, 5); // loš case

console.log(cart);

console.log("=== TEST calculateTotal ===");
console.log(calculateTotal(cart));

console.log("=== TEST removeFromCart ===");
removeFromCart(cart, 1);
removeFromCart(cart, 99); // loš case

console.log(cart);

console.log("=== TEST getCheapProducts ===");
console.log(getCheapProducts(products, 100));
console.log(getCheapProducts(products, 10)); // loš case

console.log("=== TEST getProductsByCategory ===");
console.log(getProductsByCategory(products, "belt"));
console.log(getProductsByCategory(products, "shoes")); // loš case