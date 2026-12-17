import express from "express";
import Comment from "./commentModel";
import God from "../god/godModel";
import Universe from "../universe/universeModel";
import Civilization from "../civilization/civilizationModel";
import Event from "../event/eventModel";
import authenticate from "../../authenticate";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  if (req.query.targetKind && req.query.targetId) {
    const allComments = await Comment.find({
      targetKind: req.query.targetKind,
      targetId: req.query.targetId,
    })
      .populate("authorId", "name rank honoraryCouncil fullTitle")
      .sort({ createdAt: 1 });
    const topLevel = {},
      notTopLevel = {};
    for (let i in allComments) {
      if (allComments[i].parentId == null)
        topLevel[allComments[i]._id] = {
          ...allComments[i].toObject(),
          children: [],
          childrenIds: [],
        };
      else notTopLevel[allComments[i]._id] = { ...allComments[i].toObject() };
    }
    for (let i in notTopLevel) {
      if (topLevel[notTopLevel[i].parentId]) {
        topLevel[notTopLevel[i].parentId].children.push(notTopLevel[i]);
        topLevel[notTopLevel[i].parentId].childrenIds.push(
          notTopLevel[i]._id.toString(),
        );
      } else {
        for (let j in topLevel) {
          if (
            topLevel[j].childrenIds.includes(notTopLevel[i].parentId.toString())
          ) {
            topLevel[j].children.push(notTopLevel[i]);
            topLevel[j].childrenIds.push(notTopLevel[i]._id.toString());
          }
        }
      }
    }
    return res.status(200).json(topLevel);
  }
  const comments = await Comment.find();
  res.status(200).json(comments);
});

function getHandle(title) {
  let ret = "";
  title = title.toLowerCase();
  let i = title.length - 1;
  while (
    !(
      (title[i] >= "a" && title[i] <= "z") ||
      (title[i] >= "0" && title[i] <= "9")
    )
  ) {
    i--;
    if (i < 0) break;
  }
  while (
    (title[i] >= "a" && title[i] <= "z") ||
    (title[i] >= "0" && title[i] <= "9")
  ) {
    ret = title[i] + ret;
    i--;
    if (i < 0) break;
  }
  if (ret === "") return "LiterallyNotPossible";
  return ret;
}

router.post("/", authenticate, async (req, res) => {
  const comment = {
    targetKind: req.body.targetKind,
    targetId: req.body.targetId,
    authorId: req.user._id,
    body: req.body.body,
    parentId: req.body.parentId,
    likes: [],
    dislikes: [],
    mentions: req.body.mentions,
  };
  let tmp;
  switch (req.body.targetKind) {
    case "universe":
      tmp = await Universe.findById(req.body.targetId);
      if (!tmp)
        return res
          .status(404)
          .json({ code: 404, msg: "Unable to find specified universe" });
      break;
    case "civilization":
      tmp = await Civilization.findById(req.body.targetId);
      if (!tmp)
        return res
          .status(404)
          .json({ code: 404, msg: "Unable to find specified civilization" });
      break;
    case "event":
      tmp = await Event.findById(req.body.targetId);
      if (!tmp)
        return res
          .status(404)
          .json({ code: 404, msg: "Unable to find specified event" });
      break;
  }
  if (req.body.parentId) {
    tmp = await Comment.findById(req.body.parentId);
    if (!tmp)
      return res
        .status(404)
        .json({ code: 404, msg: "Unable to find specified comment" });
    if (
      tmp.targetKind != req.body.targetKind ||
      tmp.targetId != req.body.targetId
    )
      return res.status(400).json({
        code: 400,
        msg: "Targetting different object compared to parent comment",
      });
  }
  if (!Array.isArray(req.body.mentions))
    return res
      .status(400)
      .json({ code: 400, msg: "Mentions must be an array" });

  if (req.body.mentions.length > 0) {
    const gods = await God.find();
    let handles = [];
    for (let god of gods) handles.push(getHandle(god.fullTitle));
    for (let handle of req.body.mentions) {
      if (!handles.includes(handle.toLowerCase()))
        return res
          .status(404)
          .json({ code: 404, msg: "Unable to find specified user" });
    }
  }
  const newComment = await Comment(comment).save();
  res.status(201).json(newComment);
});

router.put("/:id/like", authenticate, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await Comment.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find comment" });
  const i = selected.likes.indexOf(req.user._id);
  const j = selected.dislikes.indexOf(req.user._id);
  if (i === -1) {
    selected.likes.push(req.user._id);
    if (j !== -1)
      selected.dislikes = selected.dislikes
        .slice(0, j)
        .concat(selected.dislikes.slice(j + 1));
  } else
    selected.likes = selected.likes
      .slice(0, i)
      .concat(selected.likes.slice(i + 1));
  await selected.save();
  res.status(200).json({ code: 200, msg: "Comment updated" });
});

router.put("/:id/dislike", authenticate, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await Comment.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find comment" });
  const i = selected.dislikes.indexOf(req.user._id);
  const j = selected.likes.indexOf(req.user._id);
  if (i === -1) {
    selected.dislikes.push(req.user._id);
    if (j !== -1)
      selected.likes = selected.likes
        .slice(0, j)
        .concat(selected.likes.slice(j + 1));
  } else
    selected.dislikes = selected.dislikes
      .slice(0, i)
      .concat(selected.dislikes.slice(i + 1));
  await selected.save();
  res.status(200).json({ code: 200, msg: "Comment updated" });
});

export default router;
