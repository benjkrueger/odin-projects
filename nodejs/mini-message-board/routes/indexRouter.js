// routes/authorRouter.js
const { Router } = require("express");
const indexRouter = Router();


const messages = [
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
];

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

indexRouter.post("/new", (req, res) => {
  const message = req.body.message
  const username = req.body.username
  messages.push({ text: message, user: username, added: new Date() });
  res.redirect("/")
})

indexRouter.get("/:number", (req, res) => {
  if (!Number.isInteger(Number(req.params.number))) {
    const err = new Error(`Invalid url ${req.params.number}`);
    err.statusCode = 404;
    return next(err);
  }  
  const index = Number(req.params.number)
  if (!(0 <= index && index < messages.length)) {
    const err = new Error(`Invalid index ${req.params.number}`);
    err.statusCode = 404;
    return next(err);
  }
  res.render("index", { title: "Message", messages: [messages[index]] })
})

module.exports = indexRouter;
