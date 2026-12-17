import express from "express";
import CelestialObject from "./celestialObjectModel";
import Galaxy from "../galaxy/galaxyModel";
import { canWrite } from "../../authenticate/permissions";
import authenticate from "../../authenticate";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const filters = {};
  if (req.query.universeId) {
    const galaxyIds = await Galaxy.distinct("_id", {
      universeId: req.query.universeId,
    });
    filters.galaxyId = { $in: galaxyIds };
  }
  if (req.query.galaxyId) filters.galaxyId = req.query.galaxyId; //if both exist, take the stricter one
  const celestialObjects = await CelestialObject.find(filters);
  res.status(200).json(celestialObjects);
});

router.get("/:id", async (req, res) => {
  const celestialObject = await CelestialObject.findById(req.params.id);
  if (!celestialObject)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified celestial object" });
  res.status(200).json(celestialObject);
});

router.post("/", authenticate, canWrite, async (req, res) => {
  const celestialObject = {
    name: req.body.name,
    type: req.body.type,
    age: req.body.age,
    mass: req.body.mass,
    coordinates: req.body.coordinates,
    velocity: req.body.velocity,
    galaxyId: req.body.galaxyId,
  };
  const newCelestialObject = await CelestialObject(celestialObject).save();
  res.status(201).json(newCelestialObject);
});

router.delete("/:id", authenticate, canWrite, async (req, res) => {
  const selected = await CelestialObject.findById(req.params.id);
  if (!selected)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find celestial object" });

  await CelestialObject.deleteOne({
    _id: req.params.id,
  });
  res.status(200).json({
    code: 200,
    msg: "Celestial object deleted",
  });
});

router.put("/:id", authenticate, canWrite, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await CelestialObject.findById(req.params.id);
  if (!selected)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find celestial object" });
  selected.name = req.body.name;
  selected.mass = req.body.mass;
  selected.type = req.body.type;
  selected.age = req.body.age;
  selected.coordinates = req.body.coordinates;
  selected.velocity = req.body.velocity;
  await selected.save();
  res.status(200).json({ code: 200, msg: "Celestial object updated" });
});

export default router;
