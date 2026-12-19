function showRestaurant() {
  console.log("Welcome to La Cantina!");
}
showRestaurant();

function calculateTotal(price, taxRate) {
  return price + (price * taxRate / 100);
}

const tacos = calculateTotal(10, 8);
const enchiladas = calculateTotal(12.50, 8);
const aguaFresca = calculateTotal(3, 8);

console.log("Tacos al pastor - total with tax: $" + tacos.toFixed(2));
console.log("Enchiladas - total with tax: $" + enchiladas.toFixed(2));
console.log("Agua fresca - total with tax: $" + aguaFresca.toFixed(2));


function calculateTip(total, tipPercentage) {
    return total * tipPercentage / 100;
}

const price = 10;
const totalWithTax = calculateTotal(price, 8);
const tip = calculateTip(totalWithTax, 15);

console.log("Dish: Tacos al pastor");
console.log("Price: $" + price.toFixed(2));
console.log("Total with tax: $" + totalWithTax.toFixed(2));
console.log("Tip (15%): $" + tip.toFixed(2));