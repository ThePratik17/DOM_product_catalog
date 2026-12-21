// Select the container where all product cards will be displayed.
const product_container = document.querySelector(".product-container");


// ------------------------------
// 1. Initial product data
// ------------------------------

// Array containing the original five products.
// Each product is an object with a unique ID and four other properties.
const products = [
    {
        id: 1,
        name: "Keyboard",
        price: 1500,
        category: "Electronics",
        inStock: true
    },

    {
        id: 2,
        name: "Hoodie",
        price: 3000,
        category: "Clothes",
        inStock: false
    },

    {
        id: 3,
        name: "Monitor",
        price: 25000,
        category: "Electronics",
        inStock: true
    },

    {
        id: 4,
        name: "Gloves",
        price: 500,
        category: "Clothes",
        inStock: true
    },

    {
        id: 5,
        name: "Diary",
        price: 1000,
        category: "Stationery",
        inStock: false
    }
];


// ------------------------------
// 2. Empty catalog message
// ------------------------------

// Create a paragraph to display when there are no products.
const emptyMessage = document.createElement("p");
emptyMessage.textContent = "No products available. Add a product!";

// Add the paragraph to the product container.
product_container.appendChild(emptyMessage);


// Shows or hides the empty catalog message depending on the array length.
function updateEmptyState() {
    // Hide the message if products exist.
    // Show it if the array is empty.
    emptyMessage.hidden = products.length !== 0;
}


// ------------------------------
// 3. Product ID management
// ------------------------------

// The original products have IDs from 1 to 5.
// Every newly added product will receive the next available ID.
let nextProductId = 6;


// ------------------------------
// 4. Product card creation
// ------------------------------

// Creates and returns a product card for a given product object.
function createProductCard(product) {

    // Create the main card element.
    const card = document.createElement("div");
    card.classList.add("product-cards");

    // Create and display the product name.
    const name = document.createElement("h3");
    name.textContent = product.name;
    card.appendChild(name);

    // Create and display the product price.
    const price = document.createElement("p");
    price.textContent = product.price;
    card.appendChild(price);

    // Create and display the product category.
    const category = document.createElement("p");
    category.textContent = product.category;
    card.appendChild(category);

    // Create the stock availability paragraph.
    const inStock = document.createElement("p");

    // Display different text and apply different classes
    // depending on whether the product is in stock.
    if (product.inStock) {
        inStock.textContent = "Yes!";
        card.classList.add("in-stock");
    }
    else {
        inStock.textContent = "No, Wait for the product to be restocked.";
        card.classList.add("not-in-stock");
    }

    card.appendChild(inStock);

    // Store the product's unique ID as a custom data attribute.
    // This allows us to identify the product when its Delete button is clicked.
    card.dataset.productId = product.id;

    // Create the Delete button.
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    card.appendChild(deleteButton);

    // Return the completed card so it can be appended wherever needed.
    return card;
}


// ------------------------------
// 5. Generate the original product cards
// ------------------------------

// Loop through the products array and generate a card for each product.
for (let i = 0; i < products.length; i++) {

    const card = createProductCard(products[i]);

    // Append each generated card to the product container.
    product_container.appendChild(card);
}

// Check whether the empty-state message should be displayed.
updateEmptyState();


// ------------------------------
// 6. Inventory summary
// ------------------------------

const summarize = document.querySelector(".summary");

// Create the summary heading and paragraph elements.
// These elements are created only once and reused whenever the summary updates.
const summary = document.createElement("h2");
const totalProducts = document.createElement("p");
const inStockCount = document.createElement("p");
const outOfStockCount = document.createElement("p");
const totalInventoryValue = document.createElement("p");
const averageProductCost = document.createElement("p");


// Calculates the current inventory statistics and updates the DOM.
function updateSummary(products) {

    summary.textContent = "Inventory Summary:";

    // Display the total number of products.
    totalProducts.textContent =
        "Total number of Products: " + products.length;

    // filter() returns a new array containing only products that are in stock.
    const stock_check = products.filter((product) => product.inStock);

    // The length of the filtered array gives the number of in-stock products.
    inStockCount.textContent =
        "Number of products in stock: " + stock_check.length;

    // Subtract in-stock products from the total to get out-of-stock products.
    outOfStockCount.textContent =
        "Number of products that are out of stock: " +
        (products.length - stock_check.length);

    // reduce() calculates the total value of all products.
    // b represents the current product object, so b.price accesses its price.
    const totalValue = products.reduce((a, b) => {
        return a + b.price;
    }, 0);

    totalInventoryValue.textContent =
        "Total Inventory Value: " + totalValue;

    // Calculate the average price.
    // Check whether the array contains products to avoid division by zero.
    const av = products.length > 0 ? totalValue / products.length : 0;

    averageProductCost.textContent =
        "Average product price: " + av;
}


// Append all summary elements to the summary container.
// They only need to be appended once.
summarize.appendChild(summary);
summarize.appendChild(totalProducts);
summarize.appendChild(inStockCount);
summarize.appendChild(outOfStockCount);
summarize.appendChild(totalInventoryValue);
summarize.appendChild(averageProductCost);

// Calculate and display the initial inventory summary.
updateSummary(products);


// ------------------------------
// 7. Product form and submission
// ------------------------------

// Select the feedback paragraph from index.html.
const formMessage = document.querySelector("#form-message");

// Select the product form.
const form = document.querySelector("#form");


// Listen for form submissions.
form.addEventListener("submit", (event) => {

    // Prevent the browser from reloading the page after submission.
    event.preventDefault();

    // Clear any previous feedback message.
    formMessage.textContent = "";

    // Select the product name input and retrieve its value.
    // trim() removes whitespace from the beginning and end.
    const productNameInput = document.querySelector("#Product-Name");
    const productName = productNameInput.value.trim();

    // Retrieve the price input and convert its value into a number.
    const priceInput = document.querySelector("#Price");
    const price = Number(priceInput.value);

    // Retrieve and trim the category.
    const category = document.querySelector("#Category").value.trim();

    // Retrieve the checkbox's checked state.
    // checked returns a Boolean (true or false).
    const availability = document.querySelector("#Availability").checked;


    // ------------------------------
    // 8. Form validation
    // ------------------------------

    // Reject empty or whitespace-only product names.
    if (productName === "") {
        formMessage.textContent = "Please enter a valid product name.";
        return;
    }

    // Reject empty, negative, or non-finite prices.
    // The original input value is checked because Number("") returns 0.
    if (priceInput.value === "" || price < 0 || !Number.isFinite(price)) {
        formMessage.textContent = "Please enter a valid price.";
        return;
    }

    // Reject empty or whitespace-only categories.
    if (category === "") {
        formMessage.textContent = "Please enter a valid product category.";
        return;
    }


    // ------------------------------
    // 9. Create and add a new product
    // ------------------------------

    // Construct a new product object using the form values.
    const newProduct = {
        // Assign a unique ID and increment the counter for the next product.
        id: nextProductId++,
        name: productName,
        price: price,
        category: category,
        inStock: availability,
    };

    // Add the new object to the products array.
    products.push(newProduct);

    // Generate a product card using the reusable function.
    const newCard = createProductCard(newProduct);

    // Append the newly generated card to the product container.
    product_container.appendChild(newCard);


    // ------------------------------
    // 10. Update the UI after addition
    // ------------------------------

    // Recalculate and update the inventory statistics.
    updateSummary(products);

    // Hide the empty-state message because a product now exists.
    updateEmptyState();

    // Clear all form fields.
    form.reset();

    // Display a success message.
    formMessage.textContent = "Product added successfully!";

    // Clear the success message after 2 seconds.
    setTimeout(() => {
        formMessage.textContent = "";
    }, 2000);

    // Return the cursor to the product name input.
    productNameInput.focus();
});


// ------------------------------
// 11. Product deletion (event delegation)
// ------------------------------

// Attach one click listener to the entire product container.
// Click events from child elements bubble up to this listener.
product_container.addEventListener("click", (event) => {

    // Check whether the clicked element is a Delete button
    // or something inside a Delete button.
    const deleteButton = event.target.closest(".delete-button");

    // If the click wasn't on a Delete button, stop the function.
    if (!deleteButton) {
        return;
    }

    // Find the product card containing the clicked Delete button.
    const card = deleteButton.closest(".product-cards");

    // Retrieve the card's product ID from its data attribute.
    // dataset values are strings, so convert the ID into a number.
    const productId = Number(card.dataset.productId);

    // Find the array index of the product with the matching ID.
    // findIndex() returns -1 if no matching product is found.
    const productIndex = products.findIndex((product) => {
        return product.id === productId;
    });

    // Stop if the product doesn't exist in the array.
    if (productIndex === -1) {
        return;
    }

    // Remove one product from the array at the matching index.
    products.splice(productIndex, 1);

    // Remove the corresponding product card from the DOM.
    card.remove();

    // Recalculate the inventory summary after deletion.
    updateSummary(products);

    // Display a deletion success message.
    formMessage.textContent = "Product deleted successfully!";

    // Clear the message after 2 seconds.
    setTimeout(() => {
        formMessage.textContent = "";
    }, 2000);

    // Show the empty-state message if the last product was deleted.
    updateEmptyState();
});