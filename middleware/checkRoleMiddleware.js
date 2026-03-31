import jwt from 'jsonwebtoken';

const checkRoleMiddleware = function (role) {
    return function (req, res, next) {
        if (req.method === 'POST') {
            next()
        }
        try {
            const token = req.headers.authorization.split(' ')[1];
            if (!token) {
                res.status(401).json({ message: 'Unauthorized' });
            }
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (decoded.role !== role) {
                res.status(403).json({ message: 'No role found for this role' });
            }
            req.user = decoded;
            next();
        } catch (err) {
            res.status(401).json({ message: "Unauthorized" });
            console.log(err);
        }
    }
}

export default checkRoleMiddleware;