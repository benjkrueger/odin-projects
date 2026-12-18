// routes/usersRouter.js
const { Router } = require("express");
const usersController = require("../controllers/usersController");
const usersRouter = Router();

usersRouter.get("/", usersController.getUsernames);
usersRouter.get("/delete", usersController.renderDelete);
usersRouter.post("/delete", usersController.deleteNames);

module.exports = usersRouter;
