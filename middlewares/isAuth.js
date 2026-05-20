const { jwtSecret } = require("../config/keys");
const jwt = require("jsonwebtoken");

const isAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: false,
                message: "Authorization token missing or invalid"
            });
        }

        const token = authHeader.split(" ")[1];

        const payload = jwt.verify(token, jwtSecret);

        req.user = {
            _id: payload._id,
            name: payload.name,
            email: payload.email,
            role: payload.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            status: false,
            message: error.message
        });
    }
};

module.exports = isAuth;