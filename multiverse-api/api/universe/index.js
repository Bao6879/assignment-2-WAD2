import express from "express";
import Universe from "./universeModel";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const universes = await Universe.find();
  res.status(200).json(universes);
});

router.get("/:id", async (req, res) => {
  const universe = await Universe.findById(req.params.id);
  if (!universe)
    res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });
  res.status(200).json(universe);
});

export default router;
