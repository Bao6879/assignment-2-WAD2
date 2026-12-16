import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CivilizationSchema = new Schema(
  {
    name: { type: String, required: true },
    homeSystemId: {
      type: Schema.Types.ObjectId,
      ref: "StarSystem",
      required: true,
    },
    status: { type: String, required: true },
    kardashevLevel: { type: Number, required: true },
    population: { type: Number, required: true },
    territory: [
      {
        systemId: {
          type: Schema.Types.ObjectId,
          ref: "StarSystem",
          required: true,
        },
        conqueredDate: { type: Number, required: true },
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

export default mongoose.model(
  "Civilization",
  CivilizationSchema,
  "civilizations",
);
