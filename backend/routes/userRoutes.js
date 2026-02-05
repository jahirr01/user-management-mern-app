const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { Parser } = require("json2csv");

/* ======================
   EXPORT CSV (MUST BE ON TOP)
====================== */
router.get("/export/csv", async (req, res) => {
  try {
    const users = await User.find();

    const fields = ["fullName", "email", "gender", "status"];
    const parser = new Parser({ fields });
    const csv = parser.parse(users);

    res.header("Content-Type", "text/csv");
    res.attachment("users.csv");
    res.send(csv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ======================
   CREATE USER
====================== */
router.post("/", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* ======================
   GET USERS (SEARCH + PAGINATION)
====================== */
router.get("/", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;
    const search = req.query.search || "";

    const query = {
      fullName: { $regex: search, $options: "i" }
    };

    const users = await User.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    res.json({
      users,
      page,
      pages: Math.ceil(total / limit),
      total
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ======================
   GET USER BY ID
====================== */
router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
});

/* ======================
   UPDATE USER
====================== */
router.put("/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(user);
});

/* ======================
   DELETE USER
====================== */
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;
