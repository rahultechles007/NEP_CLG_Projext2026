// =====================================================
// VELORA - CART PAGE
// =====================================================


// =====================================================
// GET HTML ELEMENTS
// =====================================================

const cartItems = document.getElementById("cartItems");

const subtotal = document.getElementById("subtotal");

const grandTotal = document.getElementById("grandTotal");


// =====================================================
// LOAD CART
// =====================================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =====================================================
// DISPLAY CART
// =====================================================

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    // Empty Cart

    if(cart.length === 0){

        cartItems.innerHTML = `

        <div class="bg-white rounded-2xl shadow p-12 text-center">

            <i class="fa-solid fa-cart-shopping text-6xl text-gray-300"></i>

            <h2 class="text-3xl font-bold text-[#4B3621] mt-6">

                Your Cart is Empty

            </h2>

            <p class="text-gray-500 mt-4">

                Continue shopping to add beautiful traditional outfits.

            </p>

            <a
                href="products.html"
                class="inline-block mt-8 bg-[#6F4E37] text-white px-8 py-3 rounded-lg hover:bg-[#5A3E2B] transition">

                Shop Now

            </a>

        </div>

        `;

        subtotal.textContent = "₹0";

        grandTotal.textContent = "₹0";

        return;

    }


    // Loop Cart

    cart.forEach(function(item){

        const product = products.find(function(p){

            return p.id === item.id;

        });

        if(!product) return;

        const itemTotal = product.price * item.quantity;

        total += itemTotal;

        cartItems.innerHTML += `

        <div class="bg-white rounded-2xl shadow-md p-6">

            <div class="grid md:grid-cols-5 gap-6 items-center">

                <!-- Image -->

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="w-full h-36 object-cover rounded-xl">

                <!-- Product -->

                <div>

                    <h3 class="text-xl font-semibold text-[#4B3621]">

                        ${product.name}

                    </h3>

                    <p class="text-gray-500 mt-2">

                        ${product.category}

                    </p>

                </div>

                <!-- Price -->

                <div>

                    <p class="font-semibold">

                        Price

                    </p>

                    <p class="text-[#6F4E37] text-xl">

                        ₹${product.price}

                    </p>

                </div>

               <!-- Quantity -->

<div>

    <p class="font-semibold mb-3">

        Quantity

    </p>

    <div class="flex items-center border rounded-lg w-fit overflow-hidden">

        <button
            class="decrease-btn px-4 py-2 bg-gray-100 hover:bg-gray-200"
            data-id="${item.id}">

            -

        </button>

        <span class="px-5 font-semibold">

            ${item.quantity}

        </span>

        <button
            class="increase-btn px-4 py-2 bg-gray-100 hover:bg-gray-200"
            data-id="${item.id}">

            +

        </button>

    </div>

</div> <!--this is newly add features -->

                <!-- Total -->

                <!-- Total & Remove -->

<div>

    <p class="font-semibold">

        Total

    </p>

    <p class="text-2xl font-bold text-[#6F4E37]">

        ₹${itemTotal}

    </p>

    <button
        class="remove-btn mt-4 text-red-500 hover:text-red-700"
        data-id="${item.id}">

        <i class="fa-solid fa-trash"></i>

        Remove

    </button>

</div>

            </div>

        </div>

        `;

    });


    subtotal.textContent = `₹${total}`;

    grandTotal.textContent = `₹${total}`;

}


// =====================================================
// LOAD PAGE
// =====================================================

displayCart();
setupCartButtons();

// =====================================================
// CART BUTTONS
// =====================================================

function setupCartButtons(){

    // Increase Quantity

    document.querySelectorAll(".increase-btn").forEach(function(button){

        button.addEventListener("click", function(){

            const id = Number(this.dataset.id);

            const item = cart.find(function(product){

                return product.id === id;

            });

            item.quantity++;

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();

            setupCartButtons();

        });

    });


    // Decrease Quantity

    document.querySelectorAll(".decrease-btn").forEach(function(button){

        button.addEventListener("click", function(){

            const id = Number(this.dataset.id);

            const item = cart.find(function(product){

                return product.id === id;

            });

            if(item.quantity > 1){

                item.quantity--;

            }

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();

            setupCartButtons();

        });

    });


    // Remove Product

    document.querySelectorAll(".remove-btn").forEach(function(button){

        button.addEventListener("click", function(){

            const id = Number(this.dataset.id);

            cart = cart.filter(function(product){

                return product.id !== id;

            });

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();

            setupCartButtons();

        });

    });

}
function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(function(item) {

        totalItems += item.quantity;

    });

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {

        cartCount.textContent = totalItems;

    }

}

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
});

displayCart();
setupCartButtons();