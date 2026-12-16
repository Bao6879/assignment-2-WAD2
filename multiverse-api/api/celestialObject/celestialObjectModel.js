import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CelestialObjectSchema = new Schema(
  {
    name: { type: String, required: true },
    galaxyId: { type: Schema.Types.ObjectId, ref: "Galaxy", required: true },
    type: { type: String, required: true },
    age: { type: Number, required: true },
    mass: { type: Number, required: true },
    coordinates: [Number],
    velocity: [Number],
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
