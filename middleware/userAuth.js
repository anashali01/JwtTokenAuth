import jwt from "jsonwebtoken"

const verifyToken = (req, res, next) => {

    const token = req.cookies.token;  // Got TOken From Cookie

    if (!token) {
        return res.json({ message: "No Token" });
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET); 
        req.user = decoded;
        next();
    } catch (error) {
        return res.json({ message: "Invalid Token" });
    }
}

export default verifyToken;