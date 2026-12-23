document.addEventListener("DOMContentLoaded", function () {

    // Image Slider

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    let current = 0;

    function showSlide(index) {

        current = (index + slides.length) % slides.length;

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        slides[current].classList.add("active");
        dots[current].classList.add("active");
    }

    document.querySelector(".next").addEventListener("click", () => {
        showSlide(current + 1);
    });

    document.querySelector(".prev").addEventListener("click", () => {
        showSlide(current - 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
        });
    });

    setInterval(() => {
        showSlide(current + 1);
    }, 5000);


    // Product Search and Category Filter

    const search = document.getElementById("productSearch");
    const cards = document.querySelectorAll(".home-product-card");
    const categories = document.querySelectorAll(".category-card");

    let selectedCategory = "All";

    function filterProducts() {

        const query = search.value.toLowerCase().trim();

        let count = 0;

        cards.forEach(card => {

            const name = card.dataset.name.toLowerCase();

            const category = card.dataset.category;

            const matchesSearch = name.includes(query);

            const matchesCategory =
                selectedCategory === "All" ||
                category === selectedCategory;

            const visible = matchesSearch && matchesCategory;

            card.style.display = visible ? "" : "none";

            if (visible) count++;
        });

        document.getElementById("noResults").hidden = count > 0;
    }

    search.addEventListener("input", filterProducts);

    document.getElementById("searchBtn").addEventListener("click", () => {
        filterProducts();
        document.getElementById("featured").scrollIntoView({
            behavior: "smooth"
        });
    });

    categories.forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;

            categories.forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            filterProducts();

            document.getElementById("featured").scrollIntoView({
                behavior: "smooth"
            });
        });
    });


    // Wishlist

    document.querySelectorAll(".wishlist-btn").forEach(button => {

        button.addEventListener("click", () => {

            const saved = button.classList.toggle("saved");

            button.textContent = saved ? "♥" : "♡";

            button.setAttribute("aria-pressed", saved);
        });
    });


    // Demo Cart

    document.querySelectorAll(".add-btn").forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".home-product-card");

            const product = {
                name: card.dataset.name,
                price: Number(card.dataset.price),
                quantity: 1
            };

            const cart = JSON.parse(
                localStorage.getItem("shopease_cart") || "[]"
            );

            const existing = cart.find(
                item => item.name === product.name
            );

            if (existing) {
                existing.quantity++;
            } else {
                cart.push(product);
            }

            localStorage.setItem(
                "shopease_cart", JSON.stringify(cart)
            );

            showToast(product.name + " added to cart!");
        });
    });


    // Notification

    function showToast(message) {

        const oldToast = document.querySelector(".home-toast");

        if (oldToast) oldToast.remove();

        const toast = document.createElement("div");

        toast.className = "home-toast";
        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 2500);
    }

});