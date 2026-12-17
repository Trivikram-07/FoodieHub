const { spawn } = require("child_process");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..", "FoodieHub");

const services = [
    ["foodiehub-api", 5000],
    ["admin-service", 5101],
    ["api-gateway", 5102],
    ["auth-service", 5103],
    ["cart-service", 5104],
    ["delivery-service", 5105],
    ["inventory-service", 5106],
    ["menu-service", 5107],
    ["notification-service", 5108],
    ["order-service", 5109],
    ["payment-service", 5110],
    ["promotion-service", 5111],
    ["restaurant-service", 5112],
    ["review-service", 5113],
    ["search-service", 5114],
    ["user-service", 5115]
];

const children = [];

for (const [name, port] of services) {
    const directory = path.join(projectRoot, "backend", name);
    const script = name === "foodiehub-api" ? "src/server.js" : "server.js";
    const child = spawn(process.execPath, [script], {
        cwd: directory,
        stdio: "inherit",
        env: { ...process.env, PORT: String(port) }
    });
    children.push(child);
}

process.on("SIGINT", () => {
    children.forEach(child => child.kill());
    process.exit();
});
