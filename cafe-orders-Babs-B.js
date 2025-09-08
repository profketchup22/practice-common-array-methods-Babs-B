
// Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"], // Drinks
  ["Croissant", "Muffin", "Bagel"] // Pastries
];

// Task 2: Log the number of drinks and number of pastries
console.log("Number of drinks:", orders[0].length); // drinks
console.log("Number of pastries:", orders[1].length); // pastries

// Task 3: Access Orders Using Bracket Notation
console.log("First drink:", orders[0][0]); // First drink // Latte
console.log("Last pastry:", orders[1][orders[1].length - 1]); // Last pastry
console.log("Second drink:", orders[0][1]); // Second drink // Tea

// Task 4: Access Orders Dynamically with Variables
let row = 0; // 0 for drinks, 1 for pastries
let column = 2; // Column index
console.log("You've just ordered:", orders[row][column]); // Espresso
row = 1; // Change to pastries
column = 0; // Change to first pastry
console.log("You've just ordered:", orders[row][column]); // Croissant

// Task 5: Loop through all drink orders
console.log("All drink orders:");
for (let i = 0; i < orders[0].length; i++) {
    console.log(orders[0][i]);
} //latte, tea, espresso

// Task 6: Add a New Order & Track Length
orders[0].push("Flat White"); // Adding new drink
console.log("Added 'Flat White' to drinks."); // Confirmation message
console.log("Updated number of drinks:", orders[0].length); // Updated drinks count
let selectedRow = 0; // Drinks
let selectedIndex = orders[0].length - 1; // Last item index
console.log("Your special order, Captain", orders[selectedRow][selectedIndex]) // Dynamic access to the new order
console.log("final menu list:", orders); // Log the final state of the orders array

