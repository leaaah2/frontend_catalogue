const API_URL = "http://localhost:8080/api";

// --- LOGIN ---
document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (res.ok) {
        alert("Login OK");

        // ✔️ SAUVEGARDE L’ID UTILISATEUR (selon ton JSON)
        localStorage.setItem("idUser", data.user.id);

        // Rediriger vers catalogue
        window.location.href = "catalog.html";
    } else {
        alert("Erreur login : " + (data.message || "Erreur inconnue"));
    }
});

// --- REGISTER ---
document.getElementById("registerForm").addEventListener("submit", async e => {
    e.preventDefault();

    const username = document.getElementById("regUsername").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    if (res.ok) {
        alert("Inscription réussie !");
    } else {
        alert("Erreur inscription : " + (data.message || "Erreur inconnue"));
    }
});
