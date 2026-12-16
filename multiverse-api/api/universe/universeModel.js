import mongoose from "mongoose";

const Schema = mongoose.Schema;

//Creation date counts from the Creation, not real life time.

const UniverseSchema = new Schema({
  name: { type: String, required: true },
  godId: { type: Schema.Types.ObjectId, ref: "God", required: true },
  creationDate: { type: Number, required: true },
  status: { type: String, required: true },
  physicalConstants: [
    {
      name: { type: String, required: true },
      value: { type: Number, required: true },
    },
  ],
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
