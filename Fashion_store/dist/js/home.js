// =====================================================
// VELORA - PRODUCTS PAGE
// =====================================================



// =====================================================
// PRODUCT DATA
// =====================================================

// const products = [

//     {
//         id: 1,
//         name: "Banarasi Silk Saree",
//         category: "Women",
//         price: 2499,
//         oldPrice: 3199,
//         rating: 4.8,
//         badge: "NEW",
//         image: "./images/products/saree1.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     },

//     {
//         id: 2,
//         name: "Cotton Printed Saree",
//         category: "Women",
//         price: 1799,
//         oldPrice: 2299,
//         rating: 4.7,
//         badge: "SALE",
//         image: "./images/products/saree2.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     },

//     {
//         id: 3,
//         name: "Men's Kurta Set",
//         category: "Men",
//         price: 1899,
//         oldPrice: 2499,
//         rating: 4.6,
//         badge: "NEW",
//         image: "./images/products/kurta1.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     },

//     {
//         id: 4,
//         name: "Sherwani",
//         category: "Men",
//         price: 4599,
//         oldPrice: 5599,
//         rating: 4.9,
//         badge: "SALE",
//         image: "./images/products/sherwani1.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     },

//     {
//         id: 5,
//         name: "Girls Lehenga",
//         category: "Kids",
//         price: 1999,
//         oldPrice: 2599,
//         rating: 4.8,
//         badge: "NEW",
//         image: "./images/products/kids1.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     },

//     {
//         id: 6,
//         name: "Boys Kurta",
//         category: "Kids",
//         price: 1499,
//         oldPrice: 1899,
//         rating: 4.5,
//         badge: "SALE",
//         image: "./images/products/kids2.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     },

//     {
//         id: 7,
//         name: "Traditional Necklace",
//         category: "Accessories",
//         price: 999,
//         oldPrice: 1399,
//         rating: 4.7,
//         badge: "HOT",
//         image: "./images/products/jewellery1.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     },

//     {
//         id: 8,
//         name: "Silk Dupatta",
//         category: "Accessories",
//         price: 799,
//         oldPrice: 1099,
//         rating: 4.6,
//         badge: "NEW",
//         image: "./images/products/dupatta1.jpg",
//         description: "Elegant Banarasi Silk Saree crafted with traditional Indian weaving. Perfect for weddings, festivals and special occasions."
//     }

// ];



// =====================================================
// HTML ELEMENTS
// =====================================================

const productsContainer = document.getElementById("productsContainer");

const categoryButtons = document.querySelectorAll(".category-btn");

const searchInput = document.getElementById("searchInput");

const sortProducts = document.getElementById("sortProducts");



// =====================================================
// CURRENT VALUES
// =====================================================

let currentCategory = "All";
let currentSearch = "";
let currentSort = "default";

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCount = document.getElementById("cartCount");
// =====================================================
// DISPLAY PRODUCTS
// =====================================================

function displayProducts(productList) {

    // Clear old products
    productsContainer.innerHTML = "";

    // Loop through each product
    productList.forEach(function (product) {

        productsContainer.innerHTML += `

        <div class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group">

            <!-- Product Image -->

            <div class="relative overflow-hidden">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="w-full h-80 object-cover group-hover:scale-105 duration-500">

                <!-- Badge -->

                <span
                    class="absolute top-4 left-4 bg-[#6F4E37] text-white text-xs px-3 py-1 rounded-full">

                    ${product.badge}

                </span>

                <!-- Wishlist -->

                <button
    class="wishlist-btn absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow hover:bg-[#DDE5D0]"
    data-id="${product.id}">

    <i class="${wishlist.includes(product.id)
            ? "fa-solid text-red-500"
            : "fa-regular"} fa-heart"></i>

</button>

            </div>

            <!-- Product Details -->

            <div class="p-5">

                <p class="text-sm text-gray-500">

                    ${product.category}

                </p>

                <h3 class="text-xl font-semibold text-[#4B3621] mt-2">

                    ${product.name}

                </h3>

                <!-- Rating -->

                <div class="flex items-center gap-2 mt-3">

                    <div class="text-yellow-500">

                        <i class="fa-solid fa-star"></i>

                    </div>

                    <span class="text-gray-600">

                        ${product.rating}

                    </span>

                </div>

                <!-- Price -->

                <div class="flex items-center gap-3 mt-4">

                    <span class="text-2xl font-bold text-[#6F4E37]">

                        ₹${product.price}

                    </span>

                    <span class="text-gray-400 line-through">

                        ₹${product.oldPrice}

                    </span>

                </div>

                <!-- Buttons -->

                <div class="grid grid-cols-2 gap-3 mt-6">

                   <button
    class="view-btn border border-[#6F4E37] text-[#6F4E37] py-3 rounded-lg hover:bg-[#DDE5D0] transition"
    data-id="${product.id}">

    View

</button>

                    <button
                        class="cart-btn bg-[#6F4E37] text-white py-3 rounded-lg hover:bg-[#5A3E2B] transition"
                        data-id="${product.id}">

                        <i class="fa-solid fa-cart-shopping"></i>

                    </button>

                </div>

            </div>

        </div>

        `;

    });

setupWishlistButtons();

setupCartButtons();

setupViewButtons();
}

//UPDATEED CARD COUNT ICON START
function updateCartCount(){

    let totalItems = 0;

    cart.forEach(function(item){

        totalItems += item.quantity;

    });

    cartCount.textContent = totalItems;

}
//UPDATEED CARD COUNT ICON END 
// =====================================================
// TOGGLE WISHLIST
// =====================================================

function setupWishlistButtons() {

    const wishlistButtons = document.querySelectorAll(".wishlist-btn");

    wishlistButtons.forEach(function(button){

        button.addEventListener("click", function(){

            const productId = Number(this.dataset.id);

            if(wishlist.includes(productId)){

                wishlist = wishlist.filter(function(id){

                    return id !== productId;

                });

            }

            else{

                wishlist.push(productId);

            }

            // Save Local Storage

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            // Refresh Products

            filterAndDisplayProducts();

        });

    });

}

// =====================================================
// FILTER + SEARCH + SORT PRODUCTS
// =====================================================

function filterAndDisplayProducts() {

    // Create a copy of all products
    let filteredProducts = [...products];

    // ============================================
    // CATEGORY FILTER
    // ============================================

    if (currentCategory !== "All") {

        filteredProducts = filteredProducts.filter(function(product) {

            return product.category === currentCategory;

        });

    }

    // ============================================
    // SEARCH FILTER
    // ============================================

    if (currentSearch !== "") {

        filteredProducts = filteredProducts.filter(function(product) {

            return product.name.toLowerCase().includes(currentSearch);

        });

    }

    // ============================================
    // SORT PRODUCTS
    // ============================================

    switch (currentSort) {

        case "low-high":

            filteredProducts.sort(function(a, b) {

                return a.price - b.price;

            });

            break;

        case "high-low":

            filteredProducts.sort(function(a, b) {

                return b.price - a.price;

            });

            break;

        case "rating":

            filteredProducts.sort(function(a, b) {

                return b.rating - a.rating;

            });

            break;

        case "latest":

            filteredProducts.sort(function(a, b) {

                return b.id - a.id;

            });

            break;

        default:

            // Keep original order
            break;

    }

    // Display Products

    displayProducts(filteredProducts);

}

// =====================================================
// LOAD PRODUCTS
// =====================================================

filterAndDisplayProducts();

// =====================================================
// CATEGORY FILTER
// =====================================================

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active style from all buttons

        categoryButtons.forEach(function (btn) {

            btn.classList.remove("bg-[#6F4E37]", "text-white");

            btn.classList.add(
                "border",
                "border-[#6F4E37]",
                "text-[#6F4E37]"
            );

        });

        // Active button style

        this.classList.remove(
            "border",
            "border-[#6F4E37]",
            "text-[#6F4E37]"
        );

        this.classList.add(
            "bg-[#6F4E37]",
            "text-white"
        );

        // Store selected category

        currentCategory = this.dataset.category;

        // Refresh Products

        filterAndDisplayProducts();

    });

});

// =====================================================
// SEARCH PRODUCTS
// =====================================================

searchInput.addEventListener("keyup", function () {

    currentSearch = this.value.toLowerCase();

    filterAndDisplayProducts();

});

// =====================================================
// SORT PRODUCTS
// =====================================================

sortProducts.addEventListener("change", function () {

    currentSort = this.value;

    filterAndDisplayProducts();

});


// =====================================================
// ADD TO CART
// =====================================================

function setupCartButtons() {

    const cartButtons = document.querySelectorAll(".cart-btn");

    cartButtons.forEach(function(button){

        button.addEventListener("click", function(){

            const productId = Number(this.dataset.id);

            // Check if product already exists

            const existingProduct = cart.find(function(item){

                return item.id === productId;

            });

            if(existingProduct){

                existingProduct.quantity++;

            }

            else{

                cart.push({

                    id: productId,

                    quantity: 1

                });

            }

            // Save Cart

            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartCount();
            alert("Product Added To Cart");

        });

    });

}
// =====================================================
// VIEW PRODUCT
// =====================================================

function setupViewButtons() {

    const viewButtons = document.querySelectorAll(".view-btn");

    viewButtons.forEach(function(button){

        button.addEventListener("click", function(){

            const productId = Number(this.dataset.id);

            // Save Product ID
            localStorage.setItem("selectedProduct", productId);

            // Open Product Details Page
            window.location.href = "product-details.html";

        });

    });

}

document.addEventListener("DOMContentLoaded", function () {

    updateCartCount();

});

setupCartButtons();
setupWishlistButtons();
setupViewButtons();



