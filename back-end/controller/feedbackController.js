const FeedbackTable = require('../modules/feedbackSchema');

const addFeedback = async (req, res) => {
  try {
    const { name, email, message, rating, userId } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newFeedback = new FeedbackTable({
      userId,
      name,
      email,
      message,
      rating,
    });

    await newFeedback.save();

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      data: newFeedback,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

const getFeedback = async (req, res) => {
  try {
    const feedbacks = await FeedbackTable.find().populate("userId", "name email");
    res.json({ success: true, data: feedbacks });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { addFeedback, getFeedback };
