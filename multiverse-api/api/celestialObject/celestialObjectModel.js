import mongoose from "mongoose";
import Galaxy from "../galaxy/galaxyModel";
import { positiveValidate, xNumber, parentExists } from "../utils";

const Schema = mongoose.Schema;

const CelestialObjectSchema = new Schema(
  {
    name: { type: String, required: true },
    galaxyId: {
      type: Schema.Types.ObjectId,
      validate: parentExists(Galaxy),
      ref: "Galaxy",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "Nebula",
        "Black Hole",
        "Red Supergiant",
        "Supernova Remnant",
        "Planetary Nebula",
        "Magnetar",
        "White Dwarf",
        "Pulsar",
        "Neutron Star",
      ],
      required: true,
    },
    age: { type: Number, validate: positiveValidate, required: true },
    mass: { type: Number, validate: positiveValidate, required: true },
    coordinates: { type: [Number], validate: xNumber(3) },
    velocity: { type: [Number], validate: xNumber(3) },
  },
  {
    timestamps: {
      updatedAt: "lastUpdated",
      createdAt: false,
    },
  },
);

export default mongoose.model(
  "CelestialObject",
  CelestialObjectSchema,
  "celestialObjects",
);
