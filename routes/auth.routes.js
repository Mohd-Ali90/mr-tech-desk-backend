const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const authController = require('../controllers/auth.controller');
const checkRole = require('../middleware/checkRole');

router.post("/sign-up", authController.signUp);

router.post("/sign-in", authController.signIn);

router.get("/", verifyToken, checkRole.checkAdmin, authController.getAllUsers);

router.get("/me", verifyToken, authController.verifyUser);

router.get("/:userId", verifyToken, checkRole.checkAdmin, authController.getOneUser);

router.put("/:userId", verifyToken, checkRole.checkAdmin, authController.updateUser);

router.delete("/:userId", verifyToken, checkRole.checkAdmin, authController.deleteUser);




module.exports = router;
