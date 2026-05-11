const jwt = require('jsonwebtoken'); // Assuming you're using JWT for authentication

function adminAuth(req, res, next) {
    try {
        const token = req.headers.authorization.split(" ")[1]; // Get token from Authorization header
        const decoded = jwt.verify(token, 'your_jwt_secret_key'); // Verify token using your secret key

        if (decoded.role !== 'admin') { // Check if the user is not an admin
            return res.status(403).json({ message: 'Access denied. Admins only.' });
        }

        req.user = decoded; // Pass user data to the request object
        next(); // Allow access
    } catch (err) {
        res.status(401).json({ message: 'Authentication failed' });
    }
}

module.exports = adminAuth;
