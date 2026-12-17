import express from "express";
import Civilization from "./civilizationModel";
import StarSystem from "../starSystem/starSystemModel";
import Galaxy from "../galaxy/galaxyModel";
import { escapeCharacters } from "../utils";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const filters = {};
  if (req.query.universeId) {
    const galaxyIds = await Galaxy.distinct("_id", {
      universeId: req.query.universeId,
    });
    const starSystemIds = await StarSystem.distinct("_id", {
      galaxyId: { $in: galaxyIds },
    });
    filters.homeSystemId = { $in: starSystemIds };
  }
  if (req.query.galaxyId) {
    const starSystemIds = await StarSystem.distinct("_id", {
      galaxyId: req.query.galaxyId,
    });
    filters.homeSystemId = { $in: starSystemIds };
  }
  if (req.query.homeSystemId) filters.homeSystemId = req.query.homeSystemId;
  if (req.query.status)
    filters.status = {
      $regex: escapeCharacters(req.query.status),
      $options: "i",
    };
  const civilizations = await Civilization.find(filters);
  res.status(200).json(civilizations);
});

router.get("/:id", async (req, res) => {
  const civilization = await Civilization.findById(req.params.id);
  if (!civilization)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified civilization" });
  res.status(200).json(civilization);
});

export default router;
