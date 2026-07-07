const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const firmController = require("../controllers/firmController");

router.get("/register/firms", firmController.getFirms);

router.use(authMiddleware);
router.put("/profile", firmController.editFirmProfile);
router.get("/employees", firmController.getEmployees);
router.post("/employee", firmController.addEmployee);
router.put("/employee/:id", firmController.editEmployee);
router.delete("/employee/:id", firmController.removeEmployee);

module.exports = router;