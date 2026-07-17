// ===============================
// SHOW / HIDE PASSWORD
// ===============================

// Login Page Password
const loginToggle = document.getElementById("togglePassword");

if (loginToggle) {

    loginToggle.addEventListener("click", function () {

        const password = document.getElementById("password");

        if (password.type === "password") {

            password.type = "text";
            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        } else {

            password.type = "password";
            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");

        }

    });

}

// Register Password
const registerToggle = document.getElementById("togglePassword");

if (registerToggle) {

    registerToggle.addEventListener("click", function () {

        const password = document.getElementById("password");

        if (password.type === "password") {

            password.type = "text";
            this.classList.replace("fa-eye", "fa-eye-slash");

        } else {

            password.type = "password";
            this.classList.replace("fa-eye-slash", "fa-eye");

        }

    });

}

// Confirm Password
const confirmToggle = document.getElementById("toggleConfirmPassword");

if (confirmToggle) {

    confirmToggle.addEventListener("click", function () {

        const confirmPassword = document.getElementById("confirmPassword");

        if (confirmPassword.type === "password") {

            confirmPassword.type = "text";
            this.classList.replace("fa-eye", "fa-eye-slash");

        } else {

            confirmPassword.type = "password";
            this.classList.replace("fa-eye-slash", "fa-eye");

        }

    });

}



// ===============================
// REGISTER USER
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const password = document.getElementById("password").value;

        const confirmPassword = document.getElementById("confirmPassword").value;



        // Empty Validation

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            password === "" ||
            confirmPassword === ""
        ) {

            alert("Please fill all fields.");

            return;
        }



        // Password Match

        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;
        }



        // Get Existing Users

        let users = JSON.parse(localStorage.getItem("users")) || [];



        // Check Duplicate Email

        const userExists = users.find(function (user) {

            return user.email === email;

        });

        if (userExists) {

            alert("Email already registered.");

            return;
        }



        // Create User Object

        const newUser = {

            id: Date.now(),

            name: name,

            email: email,

            phone: phone,

            password: password

        };



        // Save User

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));



        alert("Registration Successful.");



        window.location.href = "login.html";

    });

}






// =============================== LOGIN USER  =======================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();

        const password = document.getElementById("password").value;



        let users = JSON.parse(localStorage.getItem("users")) || [];



        const currentUser = users.find(function (user) {

            return user.email === email &&
                user.password === password;

        });



        if (!currentUser) {

            alert("Invalid Email or Password");

            return;

        }



        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );



        alert("Login Successful");



        window.location.href = "home.html";

    });

}

// ===============================
// FORGOT PASSWORD
// ===============================

const forgotPasswordForm = document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("forgotEmail").value.trim();

        const newPassword = document.getElementById("newPassword").value;

        const confirmPassword = document.getElementById("confirmNewPassword").value;

        // Check Empty Fields
        if (email === "" || newPassword === "" || confirmPassword === "") {

            alert("Please fill all fields.");

            return;
        }

        // Password Match
        if (newPassword !== confirmPassword) {

            alert("Passwords do not match.");

            return;
        }

        // Get Users
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Find User
        const userIndex = users.findIndex(function (user) {

            return user.email === email;

        });

        // Email Not Found
        if (userIndex === -1) {

            alert("Email not found.");

            return;
        }

        // Update Password
        users[userIndex].password = newPassword;

        // Save Updated Users
        localStorage.setItem("users", JSON.stringify(users));

        alert("Password updated successfully.");

        window.location.href = "login.html";

    });

}