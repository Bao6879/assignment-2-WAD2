import dotenv from "dotenv";
import express from "express";
import tasksRouter from "./api/tasks";
import usersRouter from "./api/users";
import authenticate from "./authenticate";
import godsRouter from "./api/gods";
import universeRouter from "./api/universe";
import cors from "cors";
import "./db";

dotenv.config();

const errHandler = (err, req, res, next) => {
  /* if the error in development then send stack trace to display whole error,
  if it's in production then just send error message  */
  if (process.env.NODE_ENV === "production") {
    return res.status(500).send(`Something went wrong!`);
  }
  if (err.name === "CastError") {
    return res.status(400).send({ code: 400, msg: "Invalid ID" });
  }
  res
    .status(500)
    .send(`Hey!! You caught the error 👍👍. Here's the details: ${err.stack} `);
};

const app = express();

const port = process.env.PORT;

app.use(cors());

app.use(express.static("public"));

app.use(express.json());

app.use("/api/users", usersRouter);

app.use("/api/gods", godsRouter);

app.use("/api/universes", universeRouter);

app.use("/api/tasks", authenticate, tasksRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});
