document.addEventListener("DOMContentLoaded", function () {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        const name = card.querySelector("h3").textContent;
        const price = card.querySelector(".price").textContent;
        const image = card.querySelector("img").src;

        const favoriteButton = document.createElement("button");
        favoriteButton.textContent = "♡";
        favoriteButton.className = "favorite-btn";

        card.appendChild(favoriteButton);

        if (favorites.some(item => item.name === name)) {
            favoriteButton.textContent = "♥";
        }

        favoriteButton.addEventListener("click", function () {

            const index = favorites.findIndex(item => item.name === name);

            if (index === -1) {
                favorites.push({ name, price, image });
                favoriteButton.textContent = "♥";
            } else {
                favorites.splice(index, 1);
                favoriteButton.textContent = "♡";
            }

            localStorage.setItem("favorites", JSON.stringify(favorites));

        });

        const buttons = card.querySelectorAll("button");

        buttons.forEach(button => {

            if (button === favoriteButton) return;

            button.addEventListener("click", function () {

                if (button.textContent.trim() === "Add to Cart") {

                    cart.push({ name, price, image });

                    localStorage.setItem("cart", JSON.stringify(cart));

                    button.textContent = "Added ✓";

                    setTimeout(() => {
                        button.textContent = "Add to Cart";
                    }, 1500);

                }

                if (button.textContent.trim() === "Buy Now") {
                    alert("Thank you for choosing Aurene Home!\n" + name + "\n" + price);
                }

            });

        });

    });

});
