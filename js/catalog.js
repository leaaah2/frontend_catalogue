const API_URL = "http://localhost:8080/api";
const idUser = localStorage.getItem("idUser");

if (!idUser) {
    alert("Utilisateur non connecté !");
    window.location.href = "index.html";
}

async function loadProducts() {
    const res = await fetch(`${API_URL}/products`);

    if (!res.ok) {
        alert("Erreur chargement produits");
        return;
    }

    const products = await res.json();
    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(p => {
        const div = document.createElement("div");
        div.innerHTML = `
            <h3>${p.name}</h3>
            <img src="${p.imageUrl}" alt="${p.name}" />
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
    if (!qty || qty <= 0) return;

    const res = await fetch(`${API_URL}/cart/${idUser}/items`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ productId, quantity: qty })
    });

    if (res.ok) {
        alert("Produit ajouté au panier !");
    } else {
        const err = await res.text();
        alert("Erreur ajout panier : " + err);
    }
}

loadProducts();
