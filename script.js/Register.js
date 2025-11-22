//Login form validation

function validateLogin() {
    const email = document.getElementById("emailInput").value.trim();
    const password = document.getElementById("passwordInput").value.trim();

    if (email === "" || password === "") {
        alert("⚠ Please fill all fields!");
    } else {
        alert("🎉 Login Successful!");
    }
}