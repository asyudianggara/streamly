const express = require("express");
const router = express.Router();
const watchlistController = require("../controllers/watchlistController");
const { authMiddleware } = require("../middlewares/authMiddleware");

router.use(authMiddleware);

router.post("/", watchlistController.addToWatchlist);
router.delete("/:movieId", watchlistController.removeFromWatchlist);
router.get("/", watchlistController.getWatchlist);
router.get("/check/:movieId", watchlistController.isInWatchlist);

module.exports = router;
