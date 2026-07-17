// =====================================================
// VELORA - CHECKOUT PAGE
// =====================================================


// =====================================================
// HTML ELEMENTS
// =====================================================

const checkoutItems = document.getElementById("checkoutItems");

const checkoutSubtotal = document.getElementById("checkoutSubtotal");

const checkoutTotal = document.getElementById("checkoutTotal");

const placeOrderBtn = document.getElementById("placeOrderBtn");


// =====================================================
// LOAD CART
// =====================================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =====================================================
// DISPLAY ORDER SUMMARY
// =====================================================

function displayCheckout(){

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item){

        const product = products.find(function(p){

            return p.id === item.id;

        });

        if(!product) return;

        const itemTotal = product.price * item.quantity;

        total += itemTotal;

        checkoutItems.innerHTML += `

        <div class="flex justify-between items-center">

            <div>

                <h4 class="font-semibold">

                    ${product.name}

                </h4>

                <p class="text-sm text-gray-500">

                    Qty : ${item.quantity}

                </p>

            </div>

            <span class="font-semibold">

                ₹${itemTotal}

            </span>

        </div>

        `;

    });

    checkoutSubtotal.textContent = `₹${total}`;

    checkoutTotal.textContent = `₹${total}`;

}


// =====================================================
// LOAD PAGE
// =====================================================

displayCheckout();

// =====================================================
// PLACE ORDER
// =====================================================

placeOrderBtn.addEventListener("click", function(){

    // Get Form Values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();

    const city = document.getElementById("city").value.trim();

    const pincode = document.getElementById("pincode").value.trim();


    // Validation

    if(

        name === "" ||

        email === "" ||

        phone === "" ||

        address === "" ||

        city === "" ||

        pincode === ""

    ){

        alert("Please Fill All Details");

        return;

    }


    // Get Payment Method

    const payment = document.querySelector('input[name="payment"]:checked').value;


    // Create Order

    const order = {

        orderId: Date.now(),

        name: name,

        email: email,

        phone: phone,

        address: address,

        city: city,

        pincode: pincode,

        payment: payment,

        products: cart

    };


    // Save Order

    localStorage.setItem("order", JSON.stringify(order));


    // Clear Cart

    localStorage.removeItem("cart");


    // Go To Success Page

    window.location.href = "order-success.html";

});