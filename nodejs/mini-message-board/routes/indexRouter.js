// routes/authorRouter.js
const { Router } = require("express");
const indexRouter = Router();
const db = require("../db/queries");

/*const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];*/

indexRouter.get("/", async (req, res) => {
  const messages = await db.getAllMessages();
  console.log(messages)
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

indexRouter.post("/new", async (req, res) => {
  const message = req.body.message
  const username = req.body.username
  await db.addMessage(message, username, new Date())
  res.redirect("/")
})

indexRouter.get("/:number", async (req, res, next) => {
  const messages = await db.getMessageById(req.params.number)
  if (messages) {
    res.render("index", { title: `Message ${req.params.number}`, messages: messages })
  } else {
    const err = new Error(`Invalid url ${req.params.number}`);
    err.statusCode = 404;
    return next(err);
  }  
})

module.exports = indexRouter;
