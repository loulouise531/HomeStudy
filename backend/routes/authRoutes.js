const express = require("express");

const {
  registerUser,
  loginUser,
  getMe,
  logoutUser,
  updateUser,
  deleteUser,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", protect, getMe);
router.put("/me", protect, updateUser);
router.delete("/me", protect, deleteUser);

router.post("/logout", protect, logoutUser);

module.exports = router;