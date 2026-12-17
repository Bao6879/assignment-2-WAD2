import express from "express";
import Galaxy from "./galaxyModel";
import StarSystem from "../starSystem/starSystemModel";
import CelestialObject from "../celestialObject/celestialObjectModel";
import { canWrite } from "../../authenticate/permissions";
import authenticate from "../../authenticate";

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

router.post("/", authenticate, canWrite, async (req, res) => {
  const galaxy = {
    name: req.body.name,
    clusterName: req.body.clusterName,
    status: req.body.status,
    type: req.body.type,
    age: req.body.age,
    coordinates: req.body.coordinates,
    velocity: req.body.velocity,
    universeId: req.body.universeId,
    centerBlackHole: req.body.centerBlackHole,
  };
  const newGalaxy = await Galaxy(galaxy).save();
  res.status(201).json(newGalaxy);
});

router.delete("/:id", authenticate, canWrite, async (req, res) => {
  const selected = await Galaxy.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find galaxy" });

  const starSystemsDeleted = await StarSystem.deleteMany({
    galaxyId: req.params.id,
  });
  const celestialObjectsDeleted = await CelestialObject.deleteMany({
    galaxyId: req.params.id,
  });
  await Galaxy.deleteOne({
    _id: req.params.id,
  });
  res.status(200).json({
    code: 200,
    msg:
      "Galaxy deleted, star systems deleted: " +
      starSystemsDeleted.deletedCount +
      " celestial objects deleted: " +
      celestialObjectsDeleted.deletedCount,
  });
});

router.put("/:id", authenticate, canWrite, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await Galaxy.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find galaxy" });
  selected.name = req.body.name;
  selected.clusterName = req.body.clusterName;
  selected.status = req.body.status;
  selected.type = req.body.type;
  selected.age = req.body.age;
  selected.coordinates = req.body.coordinates;
  selected.velocity = req.body.velocity;
  selected.centerBlackHole = req.body.centerBlackHole;
  await selected.save();
  res.status(200).json({ code: 200, msg: "Galaxy Updated Successfully" });
});

export default router;
