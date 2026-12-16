import express from "express";
import StarSystem from "./starSystemModel";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const filters = {};
  if (req.query.galaxyId) filters.galaxyId = req.query.galaxyId;
  const starSystems = await StarSystem.find(filters);
  res.status(200).json(starSystems);
});

router.get("/:id", async (req, res) => {
  const starSystem = await StarSystem.findById(req.params.id);
  if (!starSystem)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified star system" });
  res.status(200).json(starSystem);
});

export default router;
