const express = require("express");
const router = express.Router();

const {
  followUser,
  getAllUsers,
} = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
router.get("/", protect, getAllUsers);

router.put("/follow/:id", protect, followUser);

module.exports = router;