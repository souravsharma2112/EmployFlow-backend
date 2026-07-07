

const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const employeeController = require("../controllers/employeeController");

router.use(authMiddleware);


router.get("/profile", employeeController.getProfile);
router.put("/profile", employeeController.updateProfile);

module.exports = router;