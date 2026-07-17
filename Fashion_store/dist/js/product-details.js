// =====================================================
// VELORA - PRODUCT DETAILS PAGE
// =====================================================


// =====================================================
// PRODUCT DATA
// =====================================================

// Copy the SAME products array from products.js here.
// (Don't change anything in the array.)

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
// GET SELECTED PRODUCT ID
// =====================================================

const selectedProductId = Number(localStorage.getItem("selectedProduct"));
// UPDATE CART CONT SECTION START
const cartCount = document.getElementById("cartCount");
function updateCartCount(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(function(item){

        total += item.quantity;

    });

    cartCount.textContent = total;

}
updateCartCount();
// UPDATE CART CONT SECTION END 
// =====================================================
// FIND THE PRODUCT
// =====================================================

const product = products.find(function(item){

    return item.id === selectedProductId;

});


// =====================================================
// SELECT CONTAINER
// =====================================================

const productDetails = document.getElementById("productDetails");


// =====================================================
// IF PRODUCT NOT FOUND
// =====================================================

if(!product){

    productDetails.innerHTML = `

        <div class="col-span-2 text-center py-20">

            <h2 class="text-3xl font-bold text-red-500">

                Product Not Found

            </h2>

            <a
                href="products.html"
                class="inline-block mt-6 bg-[#6F4E37] text-white px-6 py-3 rounded-lg">

                Back To Products

            </a>

        </div>

    `;

}


// =====================================================
// DISPLAY PRODUCT
// =====================================================

else{

productDetails.innerHTML = `

<!-- Product Image -->

<div>

    <img
        src="${product.image}"
        alt="${product.name}"
        class="w-full rounded-2xl shadow-lg">

</div>


<!-- Product Information -->

<div>

    <p class="text-[#6F4E37] text-lg font-medium">

        ${product.category}

    </p>

    <h1 class="text-4xl font-bold text-[#4B3621] mt-2">

        ${product.name}

    </h1>

    <!-- Rating -->

    <div class="flex items-center gap-2 mt-5">

        <div class="text-yellow-500">

            <i class="fa-solid fa-star"></i>

        </div>

        <span class="text-gray-600">

            ${product.rating}

        </span>

    </div>

    <!-- Price -->

    <div class="flex items-center gap-4 mt-6">

        <span class="text-4xl font-bold text-[#6F4E37]">

            ₹${product.price}

        </span>

        <span class="line-through text-gray-400 text-xl">

            ₹${product.oldPrice}

        </span>

    </div>

    <!-- Description -->

    <p class="text-gray-600 leading-8 mt-8">

        ${product.description}

    </p>

    <!-- Availability -->

    <div class="mt-8">

        <span class="font-semibold">

            Availability :

        </span>

        <span class="text-green-600 font-medium">

            In Stock

        </span>

    </div>

    <!-- newly add feature -->
<!-- Size Selection -->

<div class="mt-8">

    <h3 class="font-semibold text-lg text-[#4B3621] mb-4">

        Select Size

    </h3>

    <div class="flex flex-wrap gap-3">

        <button class="size-btn px-5 py-2 border rounded-lg border-[#6F4E37] hover:bg-[#6F4E37] hover:text-white transition">
            S
        </button>

        <button class="size-btn px-5 py-2 border rounded-lg border-[#6F4E37] hover:bg-[#6F4E37] hover:text-white transition">
            M
        </button>

        <button class="size-btn px-5 py-2 border rounded-lg border-[#6F4E37] hover:bg-[#6F4E37] hover:text-white transition">
            L
        </button>

        <button class="size-btn px-5 py-2 border rounded-lg border-[#6F4E37] hover:bg-[#6F4E37] hover:text-white transition">
            XL
        </button>

        <button class="size-btn px-5 py-2 border rounded-lg border-[#6F4E37] hover:bg-[#6F4E37] hover:text-white transition">
            XXL
        </button>

    </div>

</div>

<!-- Quantity -->

<div class="mt-8">

    <h3 class="font-semibold text-lg text-[#4B3621] mb-4">

        Quantity

    </h3>

    <div class="flex items-center w-fit border rounded-lg overflow-hidden">

        <button
            id="minusBtn"
            class="px-5 py-3 bg-gray-100 hover:bg-gray-200">

            -

        </button>

        <span
            id="quantity"
            class="px-8 font-semibold">

            1

        </span>

        <button
            id="plusBtn"
            class="px-5 py-3 bg-gray-100 hover:bg-gray-200">

            +

        </button>

    </div>

</div>

<!-- End of the quantitiy products -->

    <!-- newly add feature -->

    <!-- Category -->

    <div class="mt-4">

        <span class="font-semibold">

            Category :

        </span>

        <span>

            ${product.category}

        </span>

    </div>

    <!-- Buttons -->

    <div class="flex gap-4 mt-10">

        <button
            id="addToCart"
            class="bg-[#6F4E37] text-white px-8 py-3 rounded-lg hover:bg-[#5A3E2B] transition">

            <i class="fa-solid fa-cart-shopping mr-2"></i>

            Add To Cart

        </button>

        <button
            class="border border-[#6F4E37] text-[#6F4E37] px-8 py-3 rounded-lg hover:bg-[#DDE5D0] transition">

            Buy Now

        </button>

    </div>

</div>

`;

}

// =====================================================
// QUANTITY SELECTOR
// =====================================================

let quantity = 1;

const quantityText = document.getElementById("quantity");
const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");

if (plusBtn && minusBtn) {

    plusBtn.addEventListener("click", function () {

        quantity++;

        quantityText.textContent = quantity;

    });

    minusBtn.addEventListener("click", function () {

        if (quantity > 1) {

            quantity--;

            quantityText.textContent = quantity;

        }

    });

}

// =====================================================
// ADD TO CART
// =====================================================

const addToCart = document.getElementById("addToCart");

if(addToCart){

    addToCart.addEventListener("click", function(){

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = cart.find(function(item){

            return item.id === product.id;

        });

        if(existingProduct){

          existingProduct.quantity += quantity;/// new changes happan due  according to localstorage

        }

        else{

            cart.push({ // this have any changes happan 

    id: product.id,

    quantity: quantity

});

        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert("Product Added To Cart");

    });

}

// =====================================================
// RELATED PRODUCTS
// =====================================================

const relatedProducts = document.getElementById("relatedProducts");

// Filter products of the same category except the current product
const related = products.filter(function(item){

    return item.category === product.category && item.id !== product.id;

});

// Display maximum 4 products
related.slice(0,4).forEach(function(item){

    relatedProducts.innerHTML += `

    <div class="bg-white rounded-2xl shadow hover:shadow-xl transition duration-300 overflow-hidden group">

        <div class="overflow-hidden">

            <img
                src="${item.image}"
                alt="${item.name}"
                class="w-full h-72 object-cover group-hover:scale-105 transition duration-500">

        </div>

        <div class="p-5">

            <p class="text-sm text-gray-500">

                ${item.category}

            </p>

            <h3 class="text-lg font-semibold text-[#4B3621] mt-2">

                ${item.name}

            </h3>

            <div class="flex items-center gap-2 mt-3">

                <i class="fa-solid fa-star text-yellow-500"></i>

                <span>${item.rating}</span>

            </div>

            <div class="flex items-center gap-3 mt-4">

                <span class="text-xl font-bold text-[#6F4E37]">

                    ₹${item.price}

                </span>

                <span class="text-gray-400 line-through">

                    ₹${item.oldPrice}

                </span>

            </div>

            <button
                class="related-view-btn w-full mt-5 bg-[#6F4E37] text-white py-3 rounded-lg hover:bg-[#5A3E2B] transition"
                data-id="${item.id}">

                View Product

            </button>

        </div>

    </div>

    `;

});

// =====================================================
// RELATED PRODUCT VIEW BUTTON
// =====================================================

const relatedButtons = document.querySelectorAll(".related-view-btn");

relatedButtons.forEach(function(button){

    button.addEventListener("click", function(){

        localStorage.setItem("selectedProduct", this.dataset.id);

        location.reload();

    });

}); /// this to use when we have add product in cart a product in the cart section

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
});