// ======================================
// CELORA Fine Jewellery
// Shopping Cart JavaScript
// ======================================

// Array to store cart items
let cart = [];

// Running total
let total = 0;

// ======================================
// ADD TO CART
// ======================================

function addToCart(productName, price, quantityId){

    let quantity = parseInt(document.getElementById(quantityId).value);

    // Check if the product already exists
    let existingItem = cart.find(item => item.name === productName);

    if(existingItem){

        existingItem.quantity += quantity;
        existingItem.subtotal = existingItem.price * existingItem.quantity;

    }else{

        cart.push({

            name: productName,
            price: price,
            quantity: quantity,
            subtotal: price * quantity

        });

    }

    calculateTotal();

    displayCart();

    document.getElementById(quantityId).value = 1;

}

// ======================================
// CALCULATE TOTAL
// ======================================

function calculateTotal(){

    total = 0;

    cart.forEach(function(item){

        total += item.subtotal;

    });

}

// ======================================
// DISPLAY CART
// ======================================

function displayCart(){

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if(cart.length===0){

        cartItems.innerHTML = "Cart is Empty";

        document.getElementById("total").innerHTML = 0;

        return;

    }

    cart.forEach(function(item,index){

        cartItems.innerHTML += `

        <div class="cart-item">

            <h4>${item.name}</h4>

            <p>Price : ৳${item.price}</p>

            <p>Quantity : ${item.quantity}</p>

            <p>Subtotal : ৳${item.subtotal}</p>

            <button onclick="removeItem(${index})">

                Remove

            </button>

        </div>

        `;

    });

    document.getElementById("total").innerHTML = total;

}

// ======================================
// REMOVE ITEM
// ======================================

function removeItem(index){

    cart.splice(index,1);

    calculateTotal();

    displayCart();

}

// ======================================
// CLEAR CART
// ======================================

function clearCart(){

    cart=[];

    total=0;

    displayCart();

}

// ======================================
// CHECKOUT
// ======================================

function checkout(){

    if(cart.length===0){

        alert("Your cart is empty!");

        return;

    }

    alert("Thank you for shopping with CELORA!\n\nTotal Amount : ৳"+total);

    clearCart();

}
// ======================================
// SEARCH PRODUCTS
// ======================================

function searchProducts() {

    // Get what the user types
    let input = document.getElementById("search").value.toLowerCase();

    // Get all product cards
    let products = document.getElementsByClassName("product");

    // Check every product
    for (let i = 0; i < products.length; i++) {

        // Get product name
        let name = products[i]
            .getElementsByTagName("h3")[0]
            .innerText
            .toLowerCase();

        // Show or hide product
        if (name.includes(input)) {

            products[i].style.display = "block";

        } else {

            products[i].style.display = "none";

        }

    }

}
// ======================================
// FILTER PRODUCTS
// ======================================

function filterProducts(category){

    let products = document.getElementsByClassName("product");

    for(let i = 0; i < products.length; i++){

        let name = products[i]
            .getElementsByTagName("h3")[0]
            .innerText
            .toLowerCase();

        if(category === "all"){

            products[i].style.display = "block";

        }
        else if(name.includes(category)){

            products[i].style.display = "block";

        }
        else{

            products[i].style.display = "none";

        }

    }

    // Clear the search box after clicking a category
    document.getElementById("search").value = "";
}