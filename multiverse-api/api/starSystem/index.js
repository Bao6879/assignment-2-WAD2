import express from "express";
import StarSystem from "./starSystemModel";
import { canWrite } from "../../authenticate/permissions";
import authenticate from "../../authenticate";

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

router.post("/", authenticate, canWrite, async (req, res) => {
  const starSystem = {
    name: req.body.name,
    coordinates: req.body.coordinates,
    velocity: req.body.velocity,
    stars: req.body.stars,
    galaxyId: req.body.galaxyId,
  };
  const newStarSystem = await StarSystem(starSystem).save();
  res.status(201).json(newStarSystem);
});

router.delete("/:id", authenticate, canWrite, async (req, res) => {
  const selected = await StarSystem.findById(req.params.id);
  if (!selected)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find star system" });

  await StarSystem.deleteOne({
    _id: req.params.id,
  });
  res.status(200).json({
    code: 200,
    msg: "Star system deleted",
  });
});

router.put("/:id", authenticate, canWrite, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await StarSystem.findById(req.params.id);
  if (!selected)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find star system" });
  selected.name = req.body.name;
  selected.stars = req.body.stars;
  selected.coordinates = req.body.coordinates;
  selected.velocity = req.body.velocity;
  await selected.save();
  res.status(200).json({ code: 200, msg: "Star system updated" });
});

export default router;
