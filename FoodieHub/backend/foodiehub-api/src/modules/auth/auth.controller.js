
const STANDARD_USER = {
    email: "admin@foodiehub.com",
    password: "Admin@123",
    name: "FoodieHub Admin"
};

const loginUser = (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    if (email !== STANDARD_USER.email || password !== STANDARD_USER.password) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            name: STANDARD_USER.name,
            email: STANDARD_USER.email
        }
    });
};

module.exports = { loginUser };
