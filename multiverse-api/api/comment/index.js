import express from "express";
import Comment from "./commentModel";
import Universe from "../universe/universeModel";
import Civilization from "../civilization/civilizationModel";
import Event from "../event/eventModel";
import authenticate from "../../authenticate";

const router = express.Router(); // eslint-disable-line

router.get("/", async (req, res) => {
  if (req.params.targetKind && req.params.targetId) {
    const allComments = await Comment.find({
      targetKind: req.params.targetKind,
      targetId: req.params.targetId,
    }).sort({ createdAt: 1 });
    const topLevel = {},
      notTopLevel = {};
    for (let i in allComments) {
      if (allComments[i].parentId == null)
        topLevel[allComments[i]._id] = {
          ...allComments[i],
          children: [],
          childrenIds: [],
        };
      else notTopLevel[allComments[i]._id] = { ...allComments[i] };
    }
    for (let i in notTopLevel) {
      if (topLevel[notTopLevel[i].parentId]) {
        topLevel[notTopLevel[i].parentId].children.push(notTopLevel[i]);
        topLevel[notTopLevel[i].parentId].childrenIds.push(notTopLevel[i]._id);
      } else {
        for (let j in topLevel) {
          if (topLevel[j].childrenIds.contains(notTopLevel[i]._id)) {
            topLevel[j].children.push(notTopLevel[i]);
            topLevel[j].childrenIds.push(notTopLevel[i]._id);
          }
        }
      }
    }
    return res.status(200).json(topLevel);
  }
  const comments = await Comment.find();
  res.status(200).json(comments);
});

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
      tmp = await Universe.findById(targetId);
      if (!tmp)
        return res
          .status(404)
          .json({ code: 404, msg: "Unable to find specified universe" });
      break;
    case "civilization":
      tmp = await Civilization.findById(targetId);
      if (!tmp)
        return res
          .status(404)
          .json({ code: 404, msg: "Unable to find specified civilization" });
      break;
    case "event":
      tmp = await Event.findById(targetId);
      if (!tmp)
        return res
          .status(404)
          .json({ code: 404, msg: "Unable to find specified event" });
      break;
  }
  tmp = await Comment.findById(parentId);
  if (!tmp)
    return res
      .status(404)
      .json({ code: 404, msg: "Unable to find specified comment" });
  const newComment = await Comment(comment).save();
  res.status(201).json(newComment);
});

router.put("/:id/like", authenticate, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await Comment.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find comment" });
  if (selected.likes.contains(req.user._id)) selected.likes.pop(req.user._id);
  else selected.likes.push(req.user._id);
  await selected.save();
  res.status(200).json({ code: 200, msg: "Comment updated" });
});

router.put("/:id/dislike", authenticate, async (req, res) => {
  if (req.body._id) delete req.body._id;
  const selected = await Comment.findById(req.params.id);
  if (!selected)
    return res.status(404).json({ code: 404, msg: "Unable to find comment" });
  if (selected.dislikes.contains(req.user._id))
    selected.dislikes.pop(req.user._id);
  else selected.dislikes.push(req.user._id);
  await selected.save();
  res.status(200).json({ code: 200, msg: "Comment updated" });
});

export default router;
