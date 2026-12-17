import express from "express";
import mongoose from "mongoose";
import Universe from "./universeModel";
import escapeCharacters from "../utils";
import { hasWriteAccess } from "../../authenticate/permissions";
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

export default router;
