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

//Animated Loop
let t = 0;

function smoothGradient() {
    // Smooth loop wave
    const mix = (Math.sin(t) + 1) / 2;

    // Base gradient colors (#ff8a00 → #d4a017)
    const c1 = `hsl(32, 100%, ${45 + mix * 8}%)`; 
    const c2 = `hsl(47, 95%, ${40 + mix * 8}%)`;

    const gradient = `linear-gradient(180deg, ${c1}, ${c2})`;

    // Apply to TEXT elements (clip text)
    document.querySelectorAll(".grad-text, .hover-grad-text")
        .forEach(el => {
            el.style.background = gradient;
            el.style.webkitBackgroundClip = "text";
            el.style.color = "transparent";
        });

    // Apply to BACKGROUND elements (normal background)
    document.querySelectorAll(".highlight-badge, .avatar-more, .image-bg-grad")
        .forEach(el => {
            el.style.background = gradient;
            el.style.webkitBackgroundClip = "border-box";
            el.style.color = "white"; // ensures text on badges stays visible
        });

    t += 0.05; // animation speed
    requestAnimationFrame(smoothGradient);
}

smoothGradient();

//Fill the color cart icon
document.querySelectorAll('.wishlist-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        const heart = icon.querySelector('i');

        if (heart.classList.contains('bi-heart')) {
            // Change to fill
            heart.classList.remove('bi-heart');
            heart.classList.add('bi-heart-fill');
            icon.style.color = "#ff8a00";      // orange fill
            icon.style.padding = "3px";
        } else {
            // Back to outline
            heart.classList.remove('bi-heart-fill');
            heart.classList.add('bi-heart');
            icon.style.border = "none";
        }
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

