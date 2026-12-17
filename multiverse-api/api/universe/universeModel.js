import mongoose from "mongoose";
import { positiveValidate, xNumber, parentExists } from "../utils";

const Schema = mongoose.Schema;

//Creation date counts from the Creation, not real life time.

const UniverseSchema = new Schema({
  name: { type: String, required: true },
  godId: {
    type: Schema.Types.ObjectId,
    ref: "God",
    required: true,
  },
  creationDate: { type: Number, validate: positiveValidate, required: true },
  status: {
    type: String,
    enum: [
      "Stable",
      "Active Conflict",
      "Early Heat Death",
      "Late Heat Death",
      "In Heat Death",
      "Early Big Rip",
      "In Big Rip",
      "Late Big Rip",
      "Early Vacuum Decay",
      "In Vacuum Decay",
      "Late Vacuum Decay",
    ],
    required: true,
  },
  physicalConstants: {
    type: [
      {
        name: {
          type: String,
          enum: ["G", "c", "B", "T", "D", "M"],
          required: true,
        },
        value: { type: Number, validate: positiveValidate, required: true },
      },
    ],
    validate: {
      validator: (v) =>
        v.length === 6 && new Set(v.map((c) => c.name)).size === 6,
      message: "Must have exactly 6 elements, one of G, c, B, T, D, and M.",
    },
    required: true,
  },
  galaxySuperclusters: [
    {
      name: { type: String, required: true },
      galaxyClusters: [
        {
          name: { type: String, required: true },
        },
      ],
    },
  ],
});

export default mongoose.model("Universe", UniverseSchema, "universes");
