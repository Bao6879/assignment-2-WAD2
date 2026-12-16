import mongoose from "mongoose";

const Schema = mongoose.Schema;

const GodSchema = new Schema({
  name: { type: String, required: true },
  fullTitle: { type: String, required: true },
  rank: { type: Number, required: true },
});

export default mongoose.model("God", GodSchema, "gods");
