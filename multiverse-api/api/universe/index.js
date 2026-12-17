import express from "express";
import mongoose from "mongoose";
import Universe from "./universeModel";
import Galaxy from "../galaxy/galaxyModel";
import StarSystem from "../starSystem/starSystemModel";
import CelestialObject from "../celestialObject/celestialObjectModel";
import escapeCharacters from "../utils";
import {
  canWrite,
  hasWriteAccess,
  isAdmin,
} from "../../authenticate/permissions";
import authenticate from "../../authenticate";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  const filters = {};
  if (req.query.godId)
    filters.godId = new mongoose.Types.ObjectId(req.query.godId);
  if (req.query.status)
    filters.status = {
      $regex: escapeCharacters(req.query.status),
      $options: "i",
    };
  if (req.query.name)
    filters.name = { $regex: escapeCharacters(req.query.name), $options: "i" };
  const universes = await Universe.aggregate([
    {
      $match: filters,
    },
    {
      $lookup: {
        from: "galaxies",
        localField: "_id",
        foreignField: "universeId",
        as: "galaxies",
      },
    },
    {
      $lookup: {
        from: "starSystems",
        localField: "galaxies._id",
        foreignField: "galaxyId",
        as: "starSystems",
      },
    },
    {
      $lookup: {
        from: "civilizations",
        localField: "starSystems._id",
        foreignField: "homeSystemId",
        as: "civilizations",
      },
    },
    {
      $lookup: {
        from: "events",
        localField: "_id",
        foreignField: "universeId",
        as: "events",
      },
    },
    {
      $lookup: {
        from: "gods",
        localField: "godId",
        foreignField: "_id",
        pipeline: [
          { $project: { name: 1, fullTitle: 1, honoraryCouncil: 1, rank: 1 } },
        ],
        as: "godData",
      },
    },
    {
      $set: {
        galaxyCount: { $size: "$galaxies" },
        systemCount: { $size: "$starSystems" },
        civilizationCount: { $size: "$civilizations" },
        eventCount: { $size: "$events" },
        godData: { $first: "$godData" },
      },
    },
    {
      $project: {
        galaxies: 0,
        starSystems: 0,
        civilizations: 0,
        events: 0,
        godId: 0,
      },
    },
  ]);
  res.status(200).json(universes);
});

router.get("/mine", authenticate, async (req, res) => {
  const universes = await Universe.find({ godId: req.user._id });
  res.status(200).json(universes);
});

router.get("/:id", async (req, res) => {
  const [universe] = await Universe.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(req.params.id),
      },
    },
    {
      $lookup: {
        from: "gods",
        localField: "godId",
        foreignField: "_id",
        pipeline: [
          { $project: { name: 1, fullTitle: 1, honoraryCouncil: 1, rank: 1 } },
        ],
        as: "godData",
      },
    },
    {
      $set: {
        godData: { $first: "$godData" },
      },
    },
    {
      $project: {
        godId: 0,
      },
    },
  ]);
  if (!universe)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });
  res.status(200).json(universe);
});

router.post("/", authenticate, canWrite, async (req, res) => {
  const universe = {
    godId: req.user._id,
    name: req.body.name,
    creationDate: req.body.creationDate,
    status: req.body.status,
    physicalConstants: req.body.physicalConstants,
    galaxySuperclusters: req.body.galaxySuperclusters,
  };
  const newUniverse = await Universe(universe).save();
  res.status(201).json(newUniverse);
});

router.delete("/:id", authenticate, canWrite, async (req, res) => {
  const selected = await Universe.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find universe" });
  const galaxyIds = Galaxy.distinct("_id", { universeId: selected._id });

  const starSystemsDeleted = await StarSystem.deleteMany({
    galaxyId: { $in: galaxyIds },
  });
  const celestialObjectsDeleted = await CelestialObject.deleteMany({
    galaxyId: { $in: galaxyIds },
  });
  const galaxiesDeleted = await Galaxy.deleteMany({ _id: { $in: galaxyIds } });

  const universeDeleted = await Universe.deleteOne({
    _id: req.params.id,
  });
  res.status(200).json({
    code: 200,
    msg:
      "Universe deleted, galaxies deleted: " +
      galaxiesDeleted.deletedCount +
      " star systems deleted: " +
      starSystemsDeleted.deletedCount +
      " celestial objects deleted: " +
      celestialObjectsDeleted.deletedCount,
  });
});

router.put("/:id", authenticate, canWrite, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await Universe.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find universe" });
  const universe = {
    godId: req.user._id,
    name: req.body.name,
    creationDate: req.body.creationDate,
    status: req.body.status,
    physicalConstants: req.body.physicalConstants,
    galaxySuperclusters: req.body.galaxySuperclusters,
  };
  try {
    const updated = new Universe(universe);
    await updated.save();
  } catch (err) {
    if (err.name === "ValidationError")
      return res.status(400).json({
        code: 400,
        msg: "Unable to update universe. Check that fields follow the schema.",
      });
    return res.status(500).json({ code: 500, msg: "Smt went wrong idk" });
  }

  res.status(200).json({ code: 200, msg: "Task Updated Successfully" });
});

export default router;
