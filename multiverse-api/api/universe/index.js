import express from "express";
import Universe from "./universeModel";
import escapeCharacters from "../utils";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const filters = {};
  if (req.query.godId) filters.godId = req.query.godId;
  if (req.query.status)
    filters.status = {
      $regex: escapeCharacters(req.query.status),
      $options: "i",
    };
  if (req.query.name)
    filters.name = { $regex: escapeCharacters(req.query.name), $options: "i" };
  const universes = await Universe.find(filters);
  res.status(200).json(universes);
});

router.get("/:id", async (req, res) => {
  const universe = await Universe.findById(req.params.id);
  if (!universe)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });
  res.status(200).json(universe);
});

export default router;
