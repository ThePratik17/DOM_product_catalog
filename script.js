const product_container = document.querySelector(".product-container");
 

const products = [
    {
        name: "Keyboard",
        price: 1500,
        category: "Electronics",
        inStock: true
    },
    
    {
        name: "Hoodie",
        price: 3000,
        category: "Clothes",
        inStock: false
    }, 

    {
        name: "Monitor",
        price: 25000,
        category: "Electronics",
        inStock: true
    },

    {
        name: "Gloves",
        price: 500,
        category: "Clothes",
        inStock: true
    },

    {
        name: "Diary",
        price: 1000,
        category: "Stationery",
        inStock: false
    }
];


for (let i = 0; i < products.length; i++) {
    const card = document.createElement("div");
    card.classList.add("product-cards");

    const name = document.createElement("h3");
    name.textContent=products[i].name;
    card.appendChild(name);

    const price = document.createElement("p");
    price.textContent=products[i].price;
    card.appendChild(price);


    const category = document.createElement("p");
    category.textContent=products[i].category;
    card.appendChild(category);


    const inStock = document.createElement("p");
    if(products[i].inStock)    {
    inStock.textContent="Yes!";
    card.classList.add("in-stock");
    }
    else  {
    inStock.textContent="No, Wait for the product to be in stock again.";
    card.classList.add("not-in-stock");
    }
    card.appendChild(inStock);

    product_container.appendChild(card)
}

const summarize = document.querySelector(".summary");

const summary = document.createElement("h2");
 summary.textContent= "Inventory Summary:"
 summarize.appendChild(summary);

const totalProducts = document.createElement("p");
totalProducts.textContent = "Total number of Products: " + products.length;
summarize.appendChild(totalProducts);

const stock_check= products.filter((product)=> product.inStock);

const inStockCount = document.createElement("p");
inStockCount.textContent= "Number of products in stock: "+ stock_check.length ;
summarize.appendChild(inStockCount);

const outOfStockCount = document.createElement("p");
outOfStockCount.textContent= "Number of products that are out of stock: "+ (products.length - stock_check.length) ;
summarize.appendChild(outOfStockCount);

const totalInventoryValue = document.createElement("p");
totalInventoryValue.textContent= "Total Inventory Value: "+
products.reduce((a,b)=>{
a+=b.price;
return a;
}, 0) ;
summarize.appendChild(totalInventoryValue);

const av= (products.reduce((a,b)=>{
a+=b.price;
return a;
}, 0))/products.length ;

const averageProductCost = document.createElement("p");
averageProductCost.textContent= "Average product price: "+av;
summarize.appendChild(averageProductCost);

