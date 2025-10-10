const foodPartnerModel  = require("../models/foodpartner.model");
const userModel = require("../models/user.model");
const jwt  = require("jsonwebtoken");

async function authFoodPartnerMiddleWare(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Please login first" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const foodPartner = await foodPartnerModel.findById(decoded.id);
        if (!foodPartner) {
            return res.status(401).json({ message: "Food partner not found" });
        }

        req.foodPartner = foodPartner;
        if (!user) return res.status(401).json({ message: "User not found" });

        next();
    } catch (err) {
        console.error("Auth Food Partner Error:", err.message);
        return res.status(401).json({ message: "Invalid token" });
    }
}

async function authUserMiddleWare(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Please login first" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        req.user = user;
        if (!user) return res.status(401).json({ message: "User not found" });

        next();
    } catch (err) {
        console.error("Auth User Error:", err.message);
        return res.status(401).json({ message: "Invalid token" });
    }
}

module.exports = {
    authFoodPartnerMiddleWare,
    authUserMiddleWare
};
