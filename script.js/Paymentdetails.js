//Auto Changing Gradient
const links = document.querySelectorAll(".nav-link");
let flip = true;

links.forEach(link => {
    link.addEventListener("click", () => {

        // Remove active from all
        links.forEach(l => l.classList.remove("active", "leftToRight", "rightToLeft"));

        // Add to clicked
        link.classList.add("active");

        // Add alternating animations
        if (flip) {
            link.classList.add("leftToRight");
        } else {
            link.classList.add("rightToLeft");
        }

        flip = !flip; // switch direction next click
    });
});

// Initialize popover
const trigger = document.getElementById('bellPopover');
const pop = new bootstrap.Popover(trigger);

// Close button action
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('close-popover')) {
        pop.hide();
    }
});

//Validate Payment method
function validatePayment() {
    const name = document.getElementById("nameInput").value.trim();
    const upi = document.getElementById("upiInput").value.trim();

    if (name === "" || upi === "") {
        alert("⚠ Please fill all fields before proceeding!");
    } else {
        // Redirect to another page
        window.location.href = "PaymentSuccessful.html";
    }
}
