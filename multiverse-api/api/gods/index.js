import express from "express";
import God from "./godModel";
import asyncHandler from "express-async-handler";

const router = express.Router(); // eslint-disable-line

// Get all gods
router.get("/", async (req, res) => {
  const gods = await God.find();
  res.status(200).json(gods);
});

// Add a new god
// TODO: add validation
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const newGod = req.body;
    const god = await God(newGod).save();
    res.status(201).json(god);
  }),
);

// Update God
// TODO: add validation
router.put("/:id", async (req, res) => {
  if (req.body._id) delete req.body._id;
  const result = await God.updateOne(
    {
      _id: req.params.id,
    },
    req.body,
  );
  if (result.matchedCount) {
    res.status(200).json({ code: 200, msg: "God Updated Successfully" });
  } else {
    res.status(404).json({ code: 404, msg: "Unable to find specified God" });
  }
});

// Delete God
router.delete("/:id", async (req, res) => {
  const result = await God.deleteOne({
    _id: req.params.id,
  });
  if (result.deletedCount) {
    res.status(204).json();
  } else {
    res.status(404).json({ code: 404, msg: "Unable to find God" });
  }
});

export default router;
