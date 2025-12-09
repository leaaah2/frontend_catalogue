const API_URL = "http://localhost:8080/api";
const idUser = localStorage.getItem("idUser");

if (!idUser) {
    alert("Utilisateur non connecté !");
    window.location.href = "index.html";
}

async function loadCart() {
    const res = await fetch(`${API_URL}/cart/${idUser}`);

    if (!res.ok) {
        alert("Erreur chargement panier");
        return;
    }

    const cart = await res.json();

    const container = document.getElementById("cart");
    container.innerHTML = "";

    cart.items.forEach(item => {
        const div = document.createElement("div");
        div.innerHTML = `
            <p>${item.product.name} — ${item.quantity}</p>
            <button onclick="updateItem(${item.id})">Modifier quantité</button>
            <button onclick="removeItem(${item.id})">Supprimer</button>
        `;
        container.appendChild(div);
    });
}

async function updateItem(itemId) {
    const qty = prompt("Nouvelle quantité :", "1");
    if (!qty || qty <= 0) return;

    const res = await fetch(`${API_URL}/cart/${idUser}/items/${itemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: qty })
    });

    if (res.ok) {
        loadCart();
    } else {
        alert("Erreur mise à jour quantité");
    }
}

async function removeItem(itemId) {
    const res = await fetch(`${API_URL}/cart/${idUser}/items/${itemId}`, {
        method: "DELETE"
    });

    if (res.ok) {
        loadCart();
    } else {
        alert("Erreur suppression produit");
    }
}

async function checkout() {
    if (!confirm("Voulez-vous vraiment valider le panier ?")) {
        return;
    }

    try {
        const res = await fetch(`${API_URL}/orders/${idUser}/checkout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        });

        if (res.ok) {
            alert("Commande validée avec succès !");
            // Optionnel : vider le panier ou rediriger
            loadCart();
        } else {
            const data = await res.json();
            alert("Erreur lors de la validation : " + (data.message || res.statusText));
        }
    } catch (err) {
        alert("Erreur réseau : " + err.message);
    }
}

loadCart();
