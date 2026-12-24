import express from "express";
import mongoose from "mongoose";
import God from "../god/godModel";
import Universe from "./universeModel";
import Galaxy from "../galaxy/galaxyModel";
import StarSystem from "../starSystem/starSystemModel";
import Comment from "../comment/commentModel";
import CelestialObject from "../celestialObject/celestialObjectModel";
import { escapeCharacters } from "../utils";
import { canWrite } from "../../authenticate/permissions";
import authenticate from "../../authenticate";

const router = express.Router(); // eslint-disable-line

async function universeMatch(filters) {
  return await Universe.aggregate([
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
}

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
  const universes = await universeMatch(filters);
  res.status(200).json(universes);
});

router.get("/list", authenticate, async (req, res) => {
  const god = await God.findOne({ _id: req.user._id }).select("+watchlist");
  let universeIds = [];
  for (let obj of god.watchlist) {
    universeIds.push(obj.universeId);
  }
  const universes = await universeMatch({ _id: { $in: universeIds } });
  let mp = {};
  for (let obj of god.watchlist) {
    mp[obj.universeId.toString()] = obj.notify;
  }
  let result = [];
  for (let universe of universes) {
    result.push({ ...universe, notify: mp[universe._id.toString()] });
  }
  res.status(200).json(result);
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

router.post("/list", authenticate, async (req, res) => {
  const universe = await Universe.findById(req.body.universeId);
  if (!universe)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });
  const god = await God.findOne({ _id: req.user._id }).select("+watchlist");
  for (let index in god.watchlist) {
    if (
      god.watchlist[index].universeId.toString() ===
      req.body.universeId.toString()
    ) {
      return res.status(200).json({ code: 200, msg: "Already in watchlist" });
    }
  }
  god.watchlist.push({ universeId: req.body.universeId, notify: true });
  await god.save();

  res.status(201).json({ code: 201, msg: "Added to watchlist" });
});

async function cascadeDeleteGalaxies(galaxyIds) {
  const starSystemsDeleted = await StarSystem.deleteMany({
    galaxyId: { $in: galaxyIds },
  });
  const celestialObjectsDeleted = await CelestialObject.deleteMany({
    galaxyId: { $in: galaxyIds },
  });
  const galaxiesDeleted = await Galaxy.deleteMany({ _id: { $in: galaxyIds } });
  return { starSystemsDeleted, celestialObjectsDeleted, galaxiesDeleted };
}

router.delete("/list/:universeId", authenticate, async (req, res) => {
  const universe = await Universe.findById(req.params.universeId);
  if (!universe)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });

  const god = await God.findOne({ _id: req.user._id }).select("+watchlist");

  let flag = false;
  for (let index in god.watchlist) {
    if (
      god.watchlist[index].universeId.toString() ===
      req.params.universeId.toString()
    ) {
      god.watchlist.splice(index, 1);
      flag = true;
      break;
    }
  }
  if (!flag)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });
  await god.save();
  return res.status(200).json({ code: 200, msg: "Deleted from watchlist" });
});

router.delete("/:id", authenticate, canWrite, async (req, res) => {
  const selected = await Universe.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find universe" });
  const galaxyIds = await Galaxy.distinct("_id", { universeId: selected._id });

  const { starSystemsDeleted, celestialObjectsDeleted, galaxiesDeleted } =
    await cascadeDeleteGalaxies(galaxyIds);
  await Universe.deleteOne({
    _id: req.params.id,
  });
  await God.updateMany(
    { "watchlist.universeId": req.params.id },
    { $pull: { watchlist: { universeId: req.params.id } } },
  );
  await Comment.deleteMany({ targetKind: "universe", targetId: req.params.id });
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

router.put("/list/:universeId", authenticate, async (req, res) => {
  const universe = await Universe.findById(req.params.universeId);
  if (!universe)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });

  if (typeof req.body.notify !== "boolean")
    return res.status(400).json({ code: 400, msg: "Notify must be a boolean" });

  const god = await God.findOne({ _id: req.user._id }).select("+watchlist");

  let flag = false;
  for (let index in god.watchlist) {
    if (
      god.watchlist[index].universeId.toString() ===
      req.params.universeId.toString()
    ) {
      god.watchlist[index].notify = req.body.notify;
      flag = true;
      break;
    }
  }
  if (!flag)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified universe" });
  await god.save();
  return res.status(200).json({ code: 200, msg: "Edited watchlist status" });
});

router.put("/:id", authenticate, canWrite, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await Universe.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find universe" });
  let ogClusters = {};
  for (let galaxySupercluster of selected.galaxySuperclusters)
    for (let galaxyCluster of galaxySupercluster.galaxyClusters)
      ogClusters[galaxyCluster._id] = galaxyCluster.name;
  selected.name = req.body.name;
  selected.creationDate = req.body.creationDate;
  selected.status = req.body.status;
  selected.physicalConstants = req.body.physicalConstants;
  selected.galaxySuperclusters = req.body.galaxySuperclusters;
  await selected.save();
  for (let galaxySupercluster of req.body.galaxySuperclusters) {
    for (let galaxyCluster of galaxySupercluster.galaxyClusters) {
      if (!galaxyCluster._id) {
        for (let i in ogClusters) {
          if (galaxyCluster.name === ogClusters[i]) delete ogClusters[i];
        }
        continue;
      } else if (galaxyCluster._id in ogClusters) {
        if (galaxyCluster.name !== ogClusters[galaxyCluster._id]) {
          await Galaxy.updateMany(
            {
              clusterName: ogClusters[galaxyCluster._id],
              universeId: selected._id,
            },
            { clusterName: galaxyCluster.name },
          );
        }
        delete ogClusters[galaxyCluster._id];
      }
    }
  }
  for (let clusterId in ogClusters) {
    const galaxyIds = await Galaxy.distinct("_id", {
      clusterName: ogClusters[clusterId],
      universeId: selected._id,
    });
    await cascadeDeleteGalaxies(galaxyIds);
  }
  res.status(200).json({ code: 200, msg: "Universe updated" });
});

export default router;
