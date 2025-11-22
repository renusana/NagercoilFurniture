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

function updateTotals() {
    let total = 0;
    document.querySelectorAll(".cart-item").forEach(item => {
        let price = parseInt(item.getAttribute("data-price"));
        let qty = parseInt(item.querySelector(".quantity").innerText);
        let subtotal = price * qty;

        item.querySelector(".subtotal").innerText = `₹${subtotal.toLocaleString()}`;
        total += subtotal;
    });

    document.getElementById("total").innerText = `₹${total.toLocaleString()}`;
}

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("increase")) {
        let parent = e.target.closest(".cart-item");
        let qty = parent.querySelector(".quantity");
        qty.innerText = parseInt(qty.innerText) + 1;
        updateTotals();
    }

    if (e.target.classList.contains("decrease")) {
        let parent = e.target.closest(".cart-item");
        let qty = parent.querySelector(".quantity");
        if (parseInt(qty.innerText) > 1) {
            qty.innerText = parseInt(qty.innerText) - 1;
            updateTotals();
        } else {
            parent.remove();
            updateTotals();
        }
    }
});

document.getElementById("clear-cart").addEventListener("click", () => {
    document.getElementById("cart-items").innerHTML = "";
    updateTotals();
});

updateTotals();
