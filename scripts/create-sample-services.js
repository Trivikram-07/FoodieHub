const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..", "FoodieHub");
const backendRoot = path.join(projectRoot, "backend");
const frontendRoot = path.join(projectRoot, "frontend");

const services = [
    { name: "admin-service", title: "Admin", port: 5101, endpoint: "admin", accent: "#7c3aed", items: ["System settings", "Audit logs", "User management"] },
    { name: "api-gateway", title: "API Gateway", port: 5102, endpoint: "gateway", accent: "#2563eb", items: ["Auth routes", "Menu routes", "Order routes"] },
    { name: "auth-service", title: "Authentication", port: 5103, endpoint: "auth", accent: "#0f766e", items: ["Admin login", "Session status", "Password policy"] },
    { name: "cart-service", title: "Cart", port: 5104, endpoint: "cart", accent: "#ea580c", items: ["Margherita Pizza", "Veg Burger", "Cold Coffee"] },
    { name: "delivery-service", title: "Delivery", port: 5105, endpoint: "delivery", accent: "#0891b2", items: ["Preparing", "Out for delivery", "Delivered"] },
    { name: "inventory-service", title: "Inventory", port: 5106, endpoint: "inventory", accent: "#65a30d", items: ["Pizza dough", "Burger buns", "Coffee beans"] },
    { name: "menu-service", title: "Menu", port: 5107, endpoint: "menu", accent: "#dc2626", items: ["Margherita Pizza", "Veg Burger", "Paneer Tikka"] },
    { name: "notification-service", title: "Notifications", port: 5108, endpoint: "notifications", accent: "#9333ea", items: ["Order confirmed", "Out for delivery", "Delivered"] },
    { name: "order-service", title: "Orders", port: 5109, endpoint: "orders", accent: "#b45309", items: ["Order FH-1001", "Order FH-1002", "Order FH-1003"] },
    { name: "payment-service", title: "Payments", port: 5110, endpoint: "payments", accent: "#059669", items: ["Card payment", "UPI payment", "Cash on delivery"] },
    { name: "promotion-service", title: "Promotions", port: 5111, endpoint: "promotions", accent: "#db2777", items: ["WELCOME20", "WEEKEND50", "FREEDEL"] },
    { name: "restaurant-service", title: "Restaurants", port: 5112, endpoint: "restaurants", accent: "#c2410c", items: ["Downtown Kitchen", "Green Leaf Cafe", "Spice Junction"] },
    { name: "review-service", title: "Reviews", port: 5113, endpoint: "reviews", accent: "#ca8a04", items: ["Great pizza", "Fast delivery", "Fresh ingredients"] },
    { name: "search-service", title: "Search", port: 5114, endpoint: "search", accent: "#4f46e5", items: ["Popular dishes", "Nearby restaurants", "New arrivals"] },
    { name: "user-service", title: "Users", port: 5115, endpoint: "users", accent: "#0284c7", items: ["Admin", "Customer One", "Customer Two"] }
];

function serverSource(service) {
    return `const http = require("http");

const PORT = ${service.port};
const items = ${JSON.stringify(service.items)}.map((name, index) => ({
    id: index + 1,
    name,
    status: "Active"
}));

const send = (res, status, body) => {
    res.writeHead(status, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS"
    });
    res.end(JSON.stringify(body));
};

const server = http.createServer((req, res) => {
    if (req.method === "OPTIONS") return send(res, 204, {});

    const url = new URL(req.url, "http://localhost:" + PORT);

    if (url.pathname === "/api/health") {
        return send(res, 200, {
            success: true,
            service: "${service.title}",
            status: "running",
            port: PORT
        });
    }

    if ("${service.endpoint}" === "auth" && url.pathname === "/api/auth/login" && req.method === "POST") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const input = JSON.parse(body || "{}");
                if (input.email === "admin@foodiehub.com" && input.password === "Admin@123") {
                    return send(res, 200, { success: true, message: "Login successful" });
                }
                send(res, 401, { success: false, message: "Invalid email or password" });
            } catch (error) {
                send(res, 400, { success: false, message: "Invalid JSON" });
            }
        });
        return;
    }

    if (url.pathname === "/api/${service.endpoint}" && req.method === "GET") {
        return send(res, 200, { success: true, items });
    }

    if (url.pathname === "/api/${service.endpoint}" && req.method === "POST") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const input = JSON.parse(body || "{}");
                if (!input.name || !input.name.trim()) {
                    return send(res, 400, { success: false, message: "Name is required" });
                }
                const item = {
                    id: items.length ? Math.max(...items.map(entry => entry.id)) + 1 : 1,
                    name: input.name.trim(),
                    status: "Active"
                };
                items.push(item);
                send(res, 201, { success: true, item });
            } catch (error) {
                send(res, 400, { success: false, message: "Invalid JSON" });
            }
        });
        return;
    }

    const deleteMatch = url.pathname.match(/^\\/api\\/${service.endpoint}\\/([^/]+)$/);
    if (deleteMatch && req.method === "DELETE") {
        const id = Number(deleteMatch[1]);
        const index = items.findIndex(item => item.id === id);
        if (index === -1) return send(res, 404, { success: false, message: "Item not found" });
        items.splice(index, 1);
        return send(res, 200, { success: true, message: "Item deleted" });
    }

    send(res, 404, { success: false, message: "Route not found" });
});

server.listen(PORT, () => {
    console.log("${service.title} service running on http://localhost:" + PORT);
});
`;
}

for (const service of services) {
    const backendDirectory = path.join(backendRoot, service.name);
    fs.mkdirSync(backendDirectory, { recursive: true });
    fs.writeFileSync(path.join(backendDirectory, "server.js"), serverSource(service));
    fs.writeFileSync(path.join(backendDirectory, "package.json"), JSON.stringify({
        name: service.name,
        version: "1.0.0",
        private: true,
        scripts: {
            start: "node server.js",
            dev: "node server.js"
        }
    }, null, 4) + "\n");

    const serviceDirectory = path.join(frontendRoot, "services", service.endpoint);
    fs.mkdirSync(serviceDirectory, { recursive: true });
    fs.writeFileSync(path.join(serviceDirectory, "index.html"), `<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${service.title} | FoodieHub</title>
    <link rel="stylesheet" href="../../styles.css">
</head>
<body data-service="${service.endpoint}" data-port="${service.port}" data-accent="${service.accent}">
    <header class="topbar">
        <a class="brand" href="../../dashboard.html">FoodieHub</a>
        <a class="back-link" href="../../dashboard.html">All services</a>
    </header>
    <main class="service-page">
        <section class="service-heading">
            <div>
                <p class="eyebrow">Backend service</p>
                <h1>${service.title}</h1>
            </div>
            <span id="status" class="status-pill">Checking...</span>
        </section>
        <section class="service-grid">
            <form id="item-form" class="panel">
                <h2>Add item</h2>
                <label for="item-name">Name</label>
                <input id="item-name" name="name" required placeholder="Enter a sample ${service.title.toLowerCase()} item">
                <button type="submit">Add</button>
                <p id="message" role="alert"></p>
            </form>
            <section class="panel">
                <h2>Available items</h2>
                <div id="items" class="item-list">Loading...</div>
            </section>
        </section>
    </main>
    <script src="../../service.js"></script>
</body>
</html>
`);
}
