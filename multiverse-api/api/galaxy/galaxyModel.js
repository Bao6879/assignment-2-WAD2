import mongoose from "mongoose";
import Universe from "../universe/universeModel";
import { positiveValidate, xNumber, parentExists } from "../utils";

const Schema = mongoose.Schema;

const GalaxySchema = new Schema(
  {
    name: { type: String, required: true },
    universeId: {
      type: Schema.Types.ObjectId,
      ref: "Universe",
      validate: parentExists(Universe),
      required: true,
    },
    clusterName: {
      type: String,
      validate: {
        validator: async function (v) {
          const universe = await Universe.findOne({ _id: this.universeId });
          if (!universe) return true;
          let clusters = [];
          for (let galaxySupercluster of universe.galaxySuperclusters)
            for (let galaxyCluster of galaxySupercluster.galaxyClusters)
              clusters.push(galaxyCluster.name);
          return clusters.includes(v);
        },
        message: "Not a cluster name in this universe",
      },
      required: true,
    },
    type: {
      type: String,
      enum: ["Elliptical", "Spiral", "Peculiar", "Extreme"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Stable", "Forming", "Dying", "Dead"],
      required: true,
    },
    age: { type: Number, validate: positiveValidate, required: true },
    coordinates: { type: [Number], validate: xNumber(3) },
    velocity: { type: [Number], validate: xNumber(3) },
    centerBlackHole: {
      name: { type: String, required: true },
      mass: { type: Number, validate: positiveValidate, required: true },
    },
  },
  {
    timestamps: {
      updatedAt: "lastUpdated",
      createdAt: false,
    },
  },
);

export default mongoose.model("Galaxy", GalaxySchema, "galaxies");
