const express = require("express");
const router = express.Router();
const watchHistoryController = require("../controllers/watchHistoryController");
const { authMiddleware } = require("../middlewares/authMiddleware");

router.use(authMiddleware);

router.post("/", watchHistoryController.saveWatchProgress);
router.get("/", watchHistoryController.getWatchHistory);
router.get("/:movieId", watchHistoryController.getWatchProgress);

module.exports = router;
