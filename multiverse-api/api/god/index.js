import express from "express";
import God from "./godModel";
import jwt from "jsonwebtoken";
import Comment from "../comment/commentModel";
import { hasWriteAccess } from "../../authenticate/permissions";
import authenticate from "../../authenticate";

const router = express.Router(); // eslint-disable-line

// Doesn't list rank 9 (admin)
router.get("/", async (req, res) => {
  const gods = await God.find({ rank: { $ne: 9 } });
  res.status(200).json(gods);
});

router.get("/me", authenticate, async (req, res) => {
  res.status(200).json({ god: req.user, canWrite: hasWriteAccess(req.user) });
});

router.get("/me/stats", authenticate, async (req, res) => {
  const comments = await Comment.countDocuments({ authorId: req.user._id });
  return res.status(200).json({ comments: comments });
});

router.get("/:id", async (req, res) => {
  const god = await God.findById(req.params.id);
  if (!god)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified God" });
  res.status(200).json(god);
});

router.put("/me", authenticate, async (req, res) => {
  const { bio, newPassword, currentPassword } = req.body;
  if (typeof bio === "string") {
    req.user.bio = bio;
    await req.user.save();
    res.status(200).json({ god: req.user });
  } else if (newPassword) {
    const god = await God.findById(req.user._id).select("+password");
    if (await god.comparePassword(currentPassword)) {
      god.password = newPassword;
      await god.save();
      res.status(200).json({ god: req.user });
    } else {
      res.status(400).json({
        code: 400,
        msg: "Current password is incorrect",
        errors: { currentPassword: "Wrong password" },
      });
    }
  }
});

router.post("/signup", async (req, res) => {
  if (
    !req.body.username ||
    !req.body.password ||
    !req.body.name ||
    !req.body.fullTitle
  ) {
    return res.status(400).json({
      success: false,
      msg: "Username, password, name and fullTitle are required.",
    });
  }
  await registerGod(req, res);
});

function secretCodeCheck(code) {
  return process.env.SECRET_CODE && code === process.env.SECRET_CODE;
}

router.post("/me/redeem", authenticate, async (req, res) => {
  if (secretCodeCheck(req.body.secretCode)) {
    req.user.honoraryCouncil = true;
    await req.user.save();
    return res.status(200).json({ god: req.user, canWrite: true });
  } else
    return res.status(400).json({ success: false, msg: "Wrong secret code." });
});

router.post("/login", async (req, res) => {
  if (!req.body.username || !req.body.password) {
    return res.status(400).json({
      success: false,
      msg: "Username, password are required.",
    });
  }
  await loginGod(req, res);
});

async function registerGod(req, res) {
  const tmp = {
    username: req.body.username,
    password: req.body.password,
    name: req.body.name,
    fullTitle: req.body.fullTitle,
    rank: 8,
    honoraryCouncil: false,
  };
  if (secretCodeCheck(req.body.secretCode)) {
    tmp.honoraryCouncil = true;
  } else if (req.body.secretCode)
    return res.status(400).json({ success: false, msg: "Wrong secret code." });
  await God.create(tmp);
  const token = jwt.sign({ username: tmp.username }, process.env.SECRET, {
    expiresIn: "7d",
  });
  res
    .status(201)
    .json({ success: true, msg: "User successfully created.", token: token });
}

async function loginGod(req, res) {
  const user = await God.findByUserName(req.body.username).select("+password");
  if (!user) {
    return res
      .status(401)
      .json({ success: false, msg: "Wrong username or password." });
  }

  const isMatch = await user.comparePassword(req.body.password);
  if (isMatch) {
    const token = jwt.sign({ username: user.username }, process.env.SECRET, {
      expiresIn: "7d",
    });
    res.status(200).json({ success: true, token: token });
  } else {
    res
      .status(401)
      .json({ success: false, msg: "Wrong username or password." });
  }
}

export default router;
