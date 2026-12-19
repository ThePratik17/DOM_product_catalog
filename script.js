const product_container = document.querySelector(".product-container");
 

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

const emptyMessage = document.createElement("p");
emptyMessage.textContent = "No products available. Add a product!";
product_container.appendChild(emptyMessage);

function updateEmptyState() {
    emptyMessage.hidden = products.length !== 0;
}

let nextProductId = 6;

function createProductCard(product) {
    const card = document.createElement("div");
    card.classList.add("product-cards");

    const name = document.createElement("h3");
    name.textContent=product.name;
    card.appendChild(name);

    const price = document.createElement("p");
    price.textContent=product.price;
    card.appendChild(price);


    const category = document.createElement("p");
    category.textContent=product.category;
    card.appendChild(category);


    const inStock = document.createElement("p");
    if(product.inStock)    {
    inStock.textContent="Yes!";
    card.classList.add("in-stock");
    }
    else  {
    inStock.textContent="No, Wait for the product to be restocked.";
    card.classList.add("not-in-stock");
    }
    card.appendChild(inStock);

    card.dataset.productId = product.id;


    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    card.appendChild(deleteButton);

    return card;
}


for (let i = 0; i < products.length; i++) {
    const card =  createProductCard(products[i]);
    product_container.appendChild(card);
}

updateEmptyState(products);

const summarize = document.querySelector(".summary");

const summary = document.createElement("h2");
const totalProducts = document.createElement("p");
const inStockCount = document.createElement("p");
const outOfStockCount = document.createElement("p");
const totalInventoryValue = document.createElement("p");
const averageProductCost = document.createElement("p");


function updateSummary(products) {
    summary.textContent = "Inventory Summary:";

    totalProducts.textContent =
        "Total number of Products: " + products.length;

    const stock_check = products.filter((product) => product.inStock);

    inStockCount.textContent =
        "Number of products in stock: " + stock_check.length;

    outOfStockCount.textContent =
        "Number of products that are out of stock: " +
        (products.length - stock_check.length);

    const totalValue = products.reduce((a, b) => {
        return a + b.price;
    }, 0);

    totalInventoryValue.textContent =
        "Total Inventory Value: " + totalValue;

    const av = products.length > 0 ? totalValue / products.length : 0;

    averageProductCost.textContent =
        "Average product price: " + av;
}

summarize.appendChild(summary);
summarize.appendChild(totalProducts);
summarize.appendChild(inStockCount);
summarize.appendChild(outOfStockCount);
summarize.appendChild(totalInventoryValue);
summarize.appendChild(averageProductCost);

updateSummary(products);

const formMessage = document.querySelector("#form-message");


const form = document.querySelector("#form");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";

const productNameInput = document.querySelector("#Product-Name");
const productName= productNameInput.value.trim();
const priceInput = document.querySelector("#Price");
const price = Number(priceInput.value);
const category= document.querySelector("#Category").value.trim();
const availability= document.querySelector("#Availability").checked;
if (productName === "") {
    formMessage.textContent = "Please enter a valid product name.";
    return;
}

if (priceInput.value === "" || price < 0 || !Number.isFinite(price)) {
    formMessage.textContent = "Please enter a valid price.";
    return;
}

if (category === "") {
    formMessage.textContent = "Please enter a valid product category.";
    return;
}
const newProduct = 
    {
        id: nextProductId++,
        name: productName,
        price: price,
        category: category,
        inStock: availability,
    }

    products.push(newProduct);
    const newCard = createProductCard(newProduct);
    product_container.appendChild(newCard);
     
    updateSummary(products);
    updateEmptyState(products);
    form.reset();
    formMessage.textContent = "Product added successfully!";

    setTimeout(() => {
    formMessage.textContent = "";
}, 2000);
    productNameInput.focus();
});


product_container.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(".delete-button");

    if (!deleteButton) {
        return;
    }
const card = deleteButton.closest(".product-cards");
const productId = Number(card.dataset.productId);
const productIndex = products.findIndex((product) => {
    return product.id === productId;
});
if (productIndex === -1) {
    return;
}
products.splice(productIndex, 1);
card.remove();
updateSummary(products);
formMessage.textContent = "Product deleted successfully!";    

setTimeout(() => {
    formMessage.textContent = "";
}, 2000);
updateEmptyState(products);
});

