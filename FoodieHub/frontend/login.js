const form = document.getElementById("login-form");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: form.email.value,
            password: form.password.value
        })
    });

    const data = await response.json();
    message.textContent = data.message;
    message.className = data.success ? "success" : "error";

    if (data.success) {
        window.setTimeout(() => {
            window.location.href = "/dashboard.html";
        }, 300);
    }
});
