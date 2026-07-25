const express = require("express");
const router = express.Router();
const feedbackController = require("../controller/feedbackController");

router.post("/addFeedback", (req, res) => {
  feedbackController.addFeedback(req, res);
});

router.get("/getFeedback", (req, res) => {
  feedbackController.getFeedback(req, res);
});

module.exports = router;
