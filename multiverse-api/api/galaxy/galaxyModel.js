import mongoose from "mongoose";

const Schema = mongoose.Schema;

const GalaxySchema = new Schema(
  {
    name: { type: String, required: true },
    universeId: { type: Schema.Types.ObjectId, required: true },
    clusterName: { type: String, required: true },
    type: { type: String, required: true },
    status: { type: String, required: true },
    age: { type: Number, required: true },
    coordinates: [
      {
        x: { type: Number, required: true },
        y: { type: Number, required: true },
        z: { type: Number, required: true },
      },
    ],
    velocity: [
      {
        x: { type: Number, required: true },
        y: { type: Number, required: true },
        z: { type: Number, required: true },
      },
    ],
    centerBlackHole: {
      name: { type: String, required: true },
      mass: { type: Number, required: true },
    },
  },
  {
    timestamps: {
      updatedAt: "lastUpdated",
    },
  },
);

export default mongoose.model("Galaxy", GalaxySchema, "galaxies");
