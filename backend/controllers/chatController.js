import Message from "../models/Message.js";
import Request from "../models/Request.js";

export const getMessages = async (req, res) => {
  try {
    const { roomId } = req.params;

    const request = await Request.findOne({ roomId }).populate("book", "isSold");
    if (!request || !request.book || request.book.isSold) {
      return res.status(404).json({ message: "This chat is no longer available" });
    }

    const messages = await Message.find({ roomId }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};