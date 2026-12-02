// middleware for checking for role

const checkRole = {
    checkAdmin(req, res, next) {
        if (req.user.role !== "admin") { return res.status(403).json({ message: "This page is only permitted for admins." }); }
        next();
    },
    checkTech(req, res, next) {
        if (req.user.role !== "tech") { return res.status(403).json({ message: "This page is only permitted for technicans." }); }
        next();
    }
}

module.exports = checkRole;