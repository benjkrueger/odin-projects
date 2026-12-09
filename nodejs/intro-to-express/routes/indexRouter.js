// routes/authorRouter.js
const { Router } = require("express");

const indexRouter = Router();
const links = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About" },
  {href: "/contact", text: "Contact"}
];

const users = ["Rose", "Cake", "Biff"];


indexRouter.get("/", (req, res) => {
  res.render("index", { links: links, users: users });
});
indexRouter.get("/about", (req, res) => {
  res.render("about", { links: links });
});




indexRouter.get("/contact", (req, res) => res.send("Contact Page"))
indexRouter.post("/contact", (req, res) => {
  const userData = req.body
  res.send(`contact Page received: userData`)
})

module.exports = indexRouter;
