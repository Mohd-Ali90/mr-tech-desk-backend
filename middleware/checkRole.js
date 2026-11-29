// middleware for checking for role

const checkRole = {
    checkAdmin(req, res, next) {
        if (req.user.role !== "admin") { return res.status(403).json({ message: "You are admin, you are not authorized" }); }
        next();
    },
    checkTech(req, res, next) {
        if (req.user.role !== "tech") { return res.status(403).json({ message: "You are not Tech, you are not authorized" }); }
        next();
    }
}

module.exports = checkRole;
