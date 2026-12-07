const products = [
    {
        id: 1,
        name: "Leather Sofa",
        price:1050,
        category: "Sofa",
        color: "Black"
    },
    {
        id: 2,
        name:"Cloud Sofa",
        price: 999,
        category: "Sofa",
        color: "Beige"
    },
    {
        id: 3,
        name: "Corner Sofa",
        price: 799,
        category: "Sofa",
        color: "Brown"
    }
];

function showProducts() {
    products.forEach(function(product) {
        console.log(product.name + " - " + product.price + "€");
    });
}

showProducts();