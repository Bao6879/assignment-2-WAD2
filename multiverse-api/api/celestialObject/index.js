import express from "express";
import CelestialObject from "./celestialObjectModel";
import Galaxy from "../galaxy/galaxyModel";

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

export default router;
