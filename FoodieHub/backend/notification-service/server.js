const http = require("http");

const PORT = Number(process.env.PORT) || 5108;
const items = ["Order confirmed","Out for delivery","Delivered"].map((name, index) => ({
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
            service: "Notifications",
            status: "running",
            port: PORT
        });
    }

    if ("notifications" === "auth" && url.pathname === "/api/auth/login" && req.method === "POST") {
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

    if (url.pathname === "/api/notifications" && req.method === "GET") {
        return send(res, 200, { success: true, items });
    }

    if (url.pathname === "/api/notifications" && req.method === "POST") {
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

    const deleteMatch = url.pathname.match(/^\/api\/notifications\/([^/]+)$/);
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
    console.log("Notifications service running on http://localhost:" + PORT);
});
