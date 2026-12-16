import express from "express";
import God from "./godModel";

const router = express.Router(); // eslint-disable-line

// Doesn't list rank 9 (admin)
router.get("/", async (req, res) => {
  const gods = await God.find({ rank: { $ne: 9 } });
  res.status(200).json(gods);
});

router.get("/:id", async (req, res) => {
  const god = await God.findById(req.params.id);
  if (!god)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified God" });
  res.status(200).json(god);
});

export default router;
