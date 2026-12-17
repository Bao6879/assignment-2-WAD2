import express from "express";
import Event from "./eventModel";
import StarSystem from "../starSystem/starSystemModel";
import { escapeCharacters } from "../utils";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const filters = {};
  if (req.query.universeId) filters.universeId = req.query.universeId;
  if (req.query.galaxyId) {
    const systemIds = await StarSystem.distinct("_id", {
      galaxyId: req.query.galaxyId,
    });
    filters["systemsInvolved.systemId"] = { $in: systemIds };
  }
  if (req.query.starSystemId)
    filters["systemsInvolved.systemId"] = req.query.starSystemId;
  if (req.query.godId) filters["godsInvolved.godId"] = req.query.godId;
  if (req.query.civilizationId)
    filters["civilizationsInvolved.civilizationId"] = req.query.civilizationId;
  if (req.query.interestTier) filters.interestTier = req.query.interestTier;
  if (req.query.name)
    filters.name = { $regex: escapeCharacters(req.query.name), $options: "i" };
  if (req.query.description)
    filters.description = {
      $regex: escapeCharacters(req.query.description),
      $options: "i",
    };
  const events = await Event.find(filters);
  res.status(200).json(events);
});

router.get("/:id", async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified event" });
  res.status(200).json(event);
});

export default router;
