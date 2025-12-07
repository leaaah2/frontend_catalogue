const API_URL = "http://localhost:8080/api";
const token = localStorage.getItem("token");

async function loadProducts() {
    const res = await fetch(`${API_URL}/products`, {
        headers: {"Authorization": `Bearer ${token}`}
    });
    const products = await res.json();
    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(p => {
        const div = document.createElement("div");
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <p>Prix : ${p.price} €</p>
            <p>Stock : ${p.stock}</p>
            <button onclick="addToCart(${p.id})">Ajouter au panier</button>
        `;
        container.appendChild(div);
    });
}

async function addToCart(productId) {
    const qty = prompt("Quantité ?", "1");
    const res = await fetch(`${API_URL}/cart/items`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({productId, quantity: qty})
    });
    if (res.ok) alert("Ajouté au panier !");
    else alert("Erreur ajout panier");
}

loadProducts();
