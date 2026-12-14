
document.addEventListener("DOMContentLoaded", () => {

    const products = document.querySelectorAll(".product-card");

    products.forEach(product => {

        const name = product.querySelector("h3").textContent;
        const price = product.querySelector(".price").textContent;

        const favorite = product.querySelector(".favorite");
        const addCart = product.querySelector(".add-cart");
        const buyNow = product.querySelector(".buy-now");

        favorite.addEventListener("click", () => {
            favorite.classList.toggle("active");

            if (favorite.classList.contains("active")) {
                favorite.textContent = "♥";
            } else {
                favorite.textContent = "♡";
            }
        });

        addCart.addEventListener("click", () => {

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            cart.push({
                name: name,
                price: price
            });

            localStorage.setItem("cart", JSON.stringify(cart));

            alert(name + " added to cart!");

        });

        buyNow.addEventListener("click", () => {
            alert("You selected " + name + " - " + price);
        });

    });

});
