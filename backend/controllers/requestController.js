import Request from "../models/Request.js";
import Book from "../models/Book.js";
import Notification from "../models/Notification.js";


export const createRequest = async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);

    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.status !== "available") {
      return res.status(400).json({ message: "Book not available" });
    }

    const existingRequest = await Request.findOne({
      book: bookId,
      requester: req.user._id,
    });

    if (existingRequest) {
      return res.status(400).json({ message: "Already requested" });
    }
    
    const roomId = `${bookId}_${req.user._id}`;

    const request = await Request.create({
      book: bookId,
      requester: req.user._id,
      roomId,
    });

    book.status = "requested";
    await book.save();

    await Notification.create({
      user: book.owner,
      type: "request",
      book: book._id,
      title: "New Book Request",
      message: `${req.user.name || "Someone"} requested your book "${book.title}".`,
      link: "/dashboard?tab=requests",
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateRequest = async (req, res) => {
  try {
    const { status } = req.body; 

    const request = await Request.findById(req.params.id).populate("book");

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.book.owner.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    request.status = status;
    await request.save();

    if (status === "accepted") {
      const book = await Book.findById(request.book._id);
      book.status = "claimed";
      await book.save();

      await Notification.create({
        user: request.requester,
        type: "request",
        book: request.book._id,
        title: "Request Accepted!",
        message: `Your request for "${request.book.title}" was accepted. You can now chat!`,
        link: `/chat/${request.roomId}`,
      });
    } else if (status === "rejected") {
      await Notification.create({
        user: request.requester,
        type: "request",
        book: request.book._id,
        title: "Request Declined",
        message: `Your request for "${request.book.title}" was declined.`,
        link: "/dashboard?tab=requests",
      });
    }
    

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

  console.log("updateRequest hit");
};


export const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ requester: req.user._id })
      .populate("book")
      .populate("requester", "name email");

    const filtered = requests.filter(
      (r) => r.book && !r.book.isSold && r.book.status !== "sold"
    );

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRequestsForMyBooks = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate({
        path: "book",
        match: {
          owner: req.user._id,
          isSold: { $ne: true },
          status: { $ne: "sold" },
        },
      })
      .populate("requester", "name email");

    const filtered = requests.filter((r) => r.book !== null);

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getChatRoom = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id).populate(
      "book",
      "isSold status"
    );

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.requester.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    if (!request.book || request.book.isSold || request.book.status === "sold") {
      return res
        .status(404)
        .json({ message: "This book has been sold or removed" });
    }

    if (request.status !== "accepted") {
      return res.status(400).json({ message: "Chat not available yet" });
    }

    res.json({ roomId: request.roomId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};