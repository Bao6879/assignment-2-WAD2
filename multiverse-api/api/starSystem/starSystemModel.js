import mongoose from "mongoose";

const Schema = mongoose.Schema;

const StarSystemSchema = new Schema(
  {
    name: { type: String, required: true },
    galaxyId: { type: Schema.Types.ObjectId, ref: "Galaxy", required: true },
    coordinates: [Number],
    velocity: [Number],
    stars: [
      {
        name: { type: String, required: true },
        type: { type: String, required: true },
        mass: { type: Number, required: true },
        age: { type: Number, required: true },
        timeSelfRot: { type: Number, required: true },
        planets: [
          {
            name: { type: String, required: true },
            type: { type: String, required: true },
            mass: { type: Number, required: true },
            age: { type: Number, required: true },
            avgDist: { type: Number, required: true },
            timeStarRot: { type: Number, required: true },
            timeSelfRot: { type: Number, required: true },
            moons: [
              {
                name: { type: String, required: true },
                mass: { type: Number, required: true },
                age: { type: Number, required: true },
                avgDist: { type: Number, required: true },
                timeRot: { type: Number, required: true },
              },
            ],
          },
        ],
        asteroids: [
          {
            name: { type: String, required: true },
            mass: { type: Number, required: true },
            timeStarRot: { type: Number, required: true },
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
