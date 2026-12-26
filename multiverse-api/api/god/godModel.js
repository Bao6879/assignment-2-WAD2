import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Universe from "../universe/universeModel";
import { parentExists } from "../utils";

const Schema = mongoose.Schema;

const GodSchema = new Schema({
  name: { type: String, required: true },
  fullTitle: {
    type: String,
    validate: {
      validator: (v) => {
        return v.length > 0 && /[a-z0-9]/i.test(v);
      },
      message:
        "Full title must be at least 1 character long and contain at least one letter or number.",
    },
    required: true,
  },
  rank: { type: Number, required: true },
  honoraryCouncil: { type: Boolean, default: false },
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  image: {
    type: String,
    default: "",
  },
  imageCredit: {
    type: String,
    default: "",
  },
  bio: {
    type: String,
    default: "",
  },
  password: {
    type: String,
    required: true,
    select: false,
    validate: {
      validator: (v) => {
        return (
          v.length >= 8 &&
          /[a-z]/.test(v) &&
          /[A-Z]/.test(v) &&
          /[0-9]/.test(v) &&
          /[!@#$%^&*()_+~`|}{:;?><,./-]/.test(v)
        );
      },
      message:
        "Password must be at least 8 characters, contain a special, lowercase, uppercase and numeric character.",
    },
  },
  watchlist: {
    type: [
      {
        universeId: {
          type: Schema.Types.ObjectId,
          ref: "Universe",
          validate: parentExists(Universe),
          required: true,
        },
        notify: {
          type: Boolean,
          default: true,
        },
      },
    ],
    select: false,
  },
});

GodSchema.pre("save", async function () {
  const saltRounds = 12;
  if (this.isModified("password") || this.isNew) {
    try {
      const hash = await bcrypt.hash(this.password, saltRounds);
      this.password = hash;
    } catch (error) {
      throw new Error(error, { cause: error });
    }
  }
});

GodSchema.statics.findByUserName = function (username) {
  return this.findOne({ username: username }).select("+password");
};

GodSchema.methods.comparePassword = async function (passw) {
  return await bcrypt.compare(passw, this.password);
};

export default mongoose.model("God", GodSchema, "gods");
