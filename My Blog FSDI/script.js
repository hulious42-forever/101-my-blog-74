let restaurantName = "Taco Town";
let customerName = "Ana";
let foodPrice = 10;
let quantity = 3;
let total = foodPrice * quantity;

console.log("Restaurant: " + restaurantName);
console.log("Total: $" + total);

// === Step 2 ===
function greetCustomer(name) {
    console.log("Welcome, " + name + "!"); 

}

greetCustomer(customerName);

// === Step 3 ===
function checkDessert(amount) {
    if (amount >= 25) {
        console.log("You get a free dessert!");
    } else {
        console.log("No free dessert today.");
    }
}

checkDessert(total);

// === Step 4 ===
for (let i = 1; i <= 5; i++) {
    console.log("Table " + i + " is ready");
}