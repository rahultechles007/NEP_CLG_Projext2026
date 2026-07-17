// =====================================================
// VELORA - PROFILE PAGE
// =====================================================


// =====================================================
// HTML ELEMENTS
// =====================================================

const profileName = document.getElementById("profileName");

const profileEmail = document.getElementById("profileEmail");

const profilePhone = document.getElementById("profilePhone");

const profileAddress = document.getElementById("profileAddress");

const saveProfileBtn = document.getElementById("saveProfileBtn");

const logoutBtn = document.getElementById("logoutBtn");


// =====================================================
// LOAD PROFILE
// =====================================================

let user = JSON.parse(localStorage.getItem("user")) || {};


// =====================================================
// DISPLAY PROFILE
// =====================================================

function displayProfile(){

    profileName.value = user.name || "";

    profileEmail.value = user.email || "";

    profilePhone.value = user.phone || "";

    profileAddress.value = user.address || "";

}

displayProfile();


// =====================================================
// SAVE PROFILE
// =====================================================

saveProfileBtn.addEventListener("click", function(){

    user = {

        name: profileName.value,

        email: profileEmail.value,

        phone: profilePhone.value,

        address: profileAddress.value

    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Profile Saved Successfully");

});


// =====================================================
// LOGOUT
// =====================================================

logoutBtn.addEventListener("click", function(){

    localStorage.removeItem("user");

    alert("Logged Out Successfully");

    window.location.href = "home.html";

});