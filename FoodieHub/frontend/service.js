const page = document.body;
const service = page.dataset.service;
const port = page.dataset.port;
const baseUrl = `/api/${service}`;

const statusElement = document.getElementById("status");
const itemsElement = document.getElementById("items");
const form = document.getElementById("item-form");
const message = document.getElementById("message");

async function checkHealth() {
    try {
        const response = await fetch(baseUrl);
        const data = await response.json();
        const isOnline = response.ok && data.success;
        statusElement.textContent = isOnline ? "Backend online" : "Backend issue";
        statusElement.className = `status-pill ${isOnline ? "online" : "offline"}`;
    } catch (error) {
        statusElement.textContent = "Backend offline";
        statusElement.className = "status-pill offline";
    }
}

async function loadItems() {
    try {
        const response = await fetch(baseUrl);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        itemsElement.innerHTML = data.items.map(item => `
            <div class="item-row">
                <div>
                    <strong>${item.name}</strong>
                    <small style="display:block;color:#6b7280">${item.status}</small>
                </div>
                <button class="delete-button" type="button" data-id="${item.id}">Delete</button>
            </div>
        `).join("");
    } catch (error) {
        itemsElement.textContent = `Could not reach the ${service} backend.`;
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const nameInput = document.getElementById("item-name");
    try {
        const response = await fetch(baseUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: nameInput.value })
        });
        const data = await response.json();
        message.textContent = data.message || (data.success ? "Item added" : "Could not add item");
        message.className = data.success ? "success" : "error";
        if (data.success) {
            nameInput.value = "";
            await loadItems();
        }
    } catch (error) {
        message.textContent = "Could not reach the backend.";
        message.className = "error";
    }
});

itemsElement.addEventListener("click", async event => {
    if (!event.target.matches(".delete-button")) return;

    try {
        const response = await fetch(`${baseUrl}/${event.target.dataset.id}`, {
            method: "DELETE"
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        await loadItems();
    } catch (error) {
        itemsElement.textContent = "Could not delete the item.";
    }
});

checkHealth();
loadItems();
