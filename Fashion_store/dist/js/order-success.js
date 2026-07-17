// =====================================================
// VELORA - ORDER SUCCESS
// =====================================================


// =====================================================
// LOAD ORDER
// =====================================================

const order = JSON.parse(localStorage.getItem("order"));

const orderId = document.getElementById("orderId");


// =====================================================
// DISPLAY ORDER ID
// =====================================================

if(order){

    orderId.textContent = "#" + order.orderId;

}

else{

    orderId.textContent = "Not Available";

}