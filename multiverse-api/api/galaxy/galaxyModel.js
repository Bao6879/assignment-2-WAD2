import mongoose from "mongoose";

const Schema = mongoose.Schema;

const GalaxySchema = new Schema(
  {
    name: { type: String, required: true },
    universeId: {
      type: Schema.Types.ObjectId,
      ref: "Universe",
      required: true,
    },
    clusterName: { type: String, required: true },
    type: { type: String, required: true },
    status: { type: String, required: true },
    age: { type: Number, required: true },
    coordinates: [Number],
    velocity: [Number],
    centerBlackHole: {
      name: { type: String, required: true },
      mass: { type: Number, required: true },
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
