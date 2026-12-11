const instruments = [
    { id: 1, name: "Concert Sitar", category: "strings", price: "₹18,500", icon: "🪕" },
    { id: 2, name: "Classical Tabla Pair", category: "percussion", price: "₹9,200", icon: "🥁" },
    { id: 3, name: "Bamboo Bansuri Flute", category: "wind", price: "₹1,800", icon: "🪈" },
    { id: 4, name: "Acoustic Guitar", category: "strings", price: "₹12,000", icon: "🎸" },
    { id: 5, name: "Carnatic Mridangam", category: "percussion", price: "₹14,500", icon: "🪘" },
    { id: 6, name: "Harmonium (9 Stopper)", category: "wind", price: "₹16,000", icon: "🎹" }
];

let cartCount = 0;

function renderProducts(items) {
    const list = document.getElementById("product-list");
    list.innerHTML = items.map(item => `
        <div class="card">
            <div style="font-size: 3rem;">${item.icon}</div>
            <h3>${item.name}</h3>
            <p class="price">${item.price}</p>
            <button class="add-btn" onclick="addToCart()">Add to Cart</button>
        </div>
    `).join("");
}

function filterItems(category) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    if (category === "all") {
        renderProducts(instruments);
    } else {
        renderProducts(instruments.filter(i => i.category === category));
    }
}

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
}

renderProducts(instruments);
