import express from "express";
import Galaxy from "./galaxyModel";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const filters = {};
  if (req.query.universeId) filters.universeId = req.query.universeId;
  const galaxies = await Galaxy.find(filters);
  res.status(200).json(galaxies);
});

router.get("/:id", async (req, res) => {
  const galaxy = await Galaxy.findById(req.params.id);
  if (!galaxy)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified galaxy" });
  res.status(200).json(galaxy);
});

export default router;
