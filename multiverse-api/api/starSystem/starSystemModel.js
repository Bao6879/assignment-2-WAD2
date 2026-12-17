import mongoose from "mongoose";
import Galaxy from "../galaxy/galaxyModel";
import { positiveValidate, xNumber, parentExists } from "../utils";

const Schema = mongoose.Schema;

const StarSystemSchema = new Schema(
  {
    name: { type: String, required: true },
    galaxyId: {
      type: Schema.Types.ObjectId,
      validate: parentExists(Galaxy),
      ref: "Galaxy",
      required: true,
    },
    coordinates: { type: [Number], validate: xNumber(3) },
    velocity: { type: [Number], validate: xNumber(3) },
    stars: [
      {
        name: { type: String, required: true },
        type: {
          type: String,
          validate: {
            validator: (v) => {
              return /^([OBAFGKM]\d(\.\d)?(V|Ve)?|D[ABCOQXZ]\d|Black Dwarf)$/.test(
                v,
              );
            },
            message: "Not a valid star type",
          },
          required: true,
        },
        mass: { type: Number, validate: positiveValidate, required: true },
        age: { type: Number, validate: positiveValidate, required: true },
        timeSelfRot: {
          type: Number,
          validate: positiveValidate,
          required: true,
        },
        planets: [
          {
            name: { type: String, required: true },
            type: {
              type: String,
              enum: [
                "Terrestrial",
                "Gas Giant",
                "Ice Giant",
                "Super-Earth",
                "Ocean",
                "Dwarf",
                "Lava",
                "Desert",
                "Frozen",
              ],
              required: true,
            },
            mass: { type: Number, validate: positiveValidate, required: true },
            age: { type: Number, validate: positiveValidate, required: true },
            avgDist: {
              type: Number,
              validate: positiveValidate,
              required: true,
            },
            timeStarRot: {
              type: Number,
              validate: positiveValidate,
              required: true,
            },
            timeSelfRot: {
              type: Number,
              validate: positiveValidate,
              required: true,
            },
            moons: [
              {
                name: { type: String, required: true },
                mass: {
                  type: Number,
                  validate: positiveValidate,
                  required: true,
                },
                age: {
                  type: Number,
                  validate: positiveValidate,
                  required: true,
                },
                avgDist: {
                  type: Number,
                  validate: positiveValidate,
                  required: true,
                },
                timeRot: {
                  type: Number,
                  validate: positiveValidate,
                  required: true,
                },
              },
            ],
          },
        ],
        asteroids: [
          {
            name: { type: String, required: true },
            mass: { type: Number, validate: positiveValidate, required: true },
            timeStarRot: {
              type: Number,
              validate: positiveValidate,
              required: true,
            },
          },
        ],
      },
    ],
  },
  {
    timestamps: {
      updatedAt: "lastUpdated",
      createdAt: false,
    },
  },
);

export default mongoose.model("StarSystem", StarSystemSchema, "starSystems");
