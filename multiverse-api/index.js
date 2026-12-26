import dotenv from "dotenv";
import express from "express";
import commentRouter from "./api/comment";
import godRouter from "./api/god";
import universeRouter from "./api/universe";
import galaxyRouter from "./api/galaxy";
import celestialObjectRouter from "./api/celestialObject";
import starSystemRouter from "./api/starSystem";
import civilizationRouter from "./api/civilization";
import eventRouter from "./api/event";
import cors from "cors";
import "./db";

dotenv.config();

// eslint-disable-next-line no-unused-vars
const errHandler = (err, req, res, next) => {
  if (err.name === "CastError" || err.name === "BSONError") {
    return res.status(400).send({ code: 400, msg: "Invalid ID" });
  } else if (err.name === "ValidationError") {
    const fields = {};
    for (const path in err.errors) {
      fields[path] = err.errors[path].message;
    }
    return res
      .status(400)
      .send({ code: 400, msg: "Invalid inputs!", errors: fields });
  } else if (err.code === 11000) {
    return res.status(400).send({ code: 400, msg: "Duplicate entry!" });
  }
  // if (process.env.NODE_ENV === "production") {
  //   return res.status(500).send(`Something went wrong!`);
  // }
  res
    .status(500)
    .send(`Hey!! You caught the error 👍👍. Here's the details: ${err.stack} `);
};

const app = express();

const port = process.env.PORT;

app.use(cors());

app.use(express.static("public"));

app.use(express.json());

app.use("/api/comments", commentRouter);
app.use("/api/gods", godRouter);
app.use("/api/universes", universeRouter);
app.use("/api/galaxies", galaxyRouter);
app.use("/api/celestialObjects", celestialObjectRouter);
app.use("/api/starSystems", starSystemRouter);
app.use("/api/civilizations", civilizationRouter);
app.use("/api/events", eventRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});
