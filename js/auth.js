const API_URL = "http://localhost:8080/api";

document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    });

    const data = await res.json();
    if (res.ok) {
        alert("Login OK");
        window.location.href = "catalog.html";
    } else {
        alert("Erreur login : " + data.message);
    }
});

document.getElementById("registerForm").addEventListener("submit", async e => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, email, password})
    });

    if (res.ok) {
        alert("Inscription réussie !");
    } else {
        const data = await res.json();
        alert("Erreur inscription : " + data.message);
    }
});
