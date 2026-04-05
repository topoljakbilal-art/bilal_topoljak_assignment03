/* =========================================
   GLOBAL VARIABLES & CONSTANTS
========================================= */

const allProducts = [
  { name: "Leather Wallet", price: 55, qty: 12 },
  { name: "Leather Belt", price: 85, qty: 8 },
  { name: "Leather Bag", price: 195, qty: 5 },
  { name: "Leather Shoes", price: 160, qty: 20 }
];
let iznos = 0; // u $
function dodajNaIznos(cena) {
  iznos += cena;
  console.log("Trenutni iznos: $" + iznos);
}
// dodajNaIznos(55);
// dodajNaIznos(85);
// dodajNaIznos(195);

function openCart() {
  alert("Trenutni iznos porudžbine je: $" + iznos);
}
const PRODUCT1_NAME = "Leather Wallet";
const PRODUCT1_PRICE = 55;   // $
let PRODUCT1_QTY = 0;

const PRODUCT2_NAME = "Leather Belt";
const PRODUCT2_PRICE = 85;   // $
let PRODUCT2_QTY = 0;

const VAT_RATE = 0.2;
const CURRENCY = "USD";
const USD_PER_EUR = 1.16;

const VALID_COUPONS = ["SAVE10", "SAVE15", "FREESHIP"];
function isValidCoupon(code) {
  return VALID_COUPONS.includes(code);
}

/* typeof test */
console.log(typeof PRODUCT1_NAME); // string
console.log(typeof PRODUCT1_PRICE); // number
console.log(typeof VAT_RATE); // number
function normalizeCoupon(code) {
  // ukloni razmake
  let trimmed = code.trim();

  // pretvori u velika slova
  let upper = trimmed.toUpperCase();

  // vrati rezultat
  return upper;
}
function validateAndNotify() {

  let inputCode = document.getElementById("promo-input").value;
  let normalized = normalizeCoupon(inputCode);

  if (isValidCoupon(normalized)) {

    if (normalized === "SAVE10") {
      alert("Vaš kupon donosi 10% popusta.");
    }
    else if (normalized === "SAVE15") {
      alert("Vaš kupon donosi 15% popusta.");
    }
    else if (normalized === "FREESHIP") {
      alert("Vaš kupon donosi besplatnu dostavu.");
    }

  } else {
    alert("Uneti kod nije validan.");
  }

}
function login() {
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  if (email === "admin" && password === "admin") {
    return true;
  } else {
    return false;
  }
}
function calculateTotalValue() {
  let totalValue = 0;

  for (let product of allProducts) {
    totalValue += product.price * product.qty;
  }

  console.log("Ukupna vrednost lagera: " + totalValue + " USD");
}

calculateTotalValue();
function handleLogin() {
  if (login()) {
    alert("Login successful!");
  } else {
    alert("Invalid credentials!");
  }
}
const lowStock = [];

for (let product of allProducts) {
  if (product.qty < 10) {
    lowStock.push(product);
  }
}

console.log(lowStock);
function findProductByName(list, searchName) {

  let search = searchName.toLowerCase().trim();

  for (let product of list) {
    if (product.name.toLowerCase() === search) {
      return product;
    }
  }

  return null;
}

console.log(findProductByName(allProducts, "leather wallet"));