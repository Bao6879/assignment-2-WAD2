import mongoose from "mongoose";

const Schema = mongoose.Schema;

const EventSchema = new Schema(
  {
    name: { type: String, required: true },
    universeId: {
      type: Schema.Types.ObjectId,
      ref: "Universe",
      required: true,
    },
    timestamp: { type: Number, required: true },
    interestTier: { type: Number, required: true },
    description: { type: String, required: true },
    civilizationsInvolved: [
      {
        civilizationId: {
          type: Schema.Types.ObjectId,
          ref: "Civilization",
          required: true,
        },
        role: { type: String, required: true },
      },
    ],
    godsInvolved: [
      {
        godId: { type: Schema.Types.ObjectId, ref: "God", required: true },
        reason: { type: String, required: true },
        action: { type: String, required: true },
      },
    ],
    systemsInvolved: [
      {
        systemId: {
          type: Schema.Types.ObjectId,
          ref: "StarSystem",
          required: true,
        },
        role: { type: String, required: true },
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

export default mongoose.model("Event", EventSchema, "events");
