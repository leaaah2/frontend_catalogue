const API_URL = "http://localhost:8080/api";
const token = localStorage.getItem("token");

async function loadCart() {
    const res = await fetch(`${API_URL}/cart`, {
        headers: {"Authorization": `Bearer ${token}`}
    });
    const cart = await res.json();
    const container = document.getElementById("cart");
    container.innerHTML = "";

    cart.items.forEach(i => {
        const div = document.createElement("div");
        div.innerHTML = `
            ${i.product.name} - ${i.quantity} x ${i.product.price} €
        `;
        container.appendChild(div);
    });
}

async function checkout() {
    const res = await fetch(`${API_URL}/orders/checkout`, {
        method: "POST",
        headers: {"Authorization": `Bearer ${token}`}
    });
    if (res.ok) {
        alert("Commande passée !");
        loadCart();
    } else {
        alert("Erreur checkout");
    }
}

loadCart();
