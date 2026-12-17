const services = [
    ["admin", "Admin", "Administration and moderation"],
    ["gateway", "API Gateway", "Central route entry point"],
    ["auth", "Authentication", "Standard demo login"],
    ["cart", "Cart", "Items ready for checkout"],
    ["delivery", "Delivery", "Delivery progress"],
    ["inventory", "Inventory", "Ingredient stock"],
    ["menu", "Menu", "Available dishes"],
    ["notifications", "Notifications", "Customer messages"],
    ["orders", "Orders", "Customer orders"],
    ["payments", "Payments", "Payment methods"],
    ["promotions", "Promotions", "Discount codes"],
    ["restaurants", "Restaurants", "Restaurant listings"],
    ["reviews", "Reviews", "Customer feedback"],
    ["search", "Search", "Catalog discovery"],
    ["users", "Users", "User records"]
];

const accents = ["#7c3aed", "#2563eb", "#0f766e", "#ea580c", "#0891b2", "#65a30d", "#dc2626", "#9333ea", "#b45309", "#059669", "#db2777", "#c2410c", "#ca8a04", "#4f46e5", "#0284c7"];

document.getElementById("service-cards").innerHTML = services.map(([key, title, description], index) => `
    <a class="service-card" style="--accent:${accents[index]}" href="services/${key}/">
        <strong>${title}</strong>
        <span>${description}</span>
        <small>Open service</small>
    </a>
`).join("");
