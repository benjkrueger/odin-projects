const db = require("../db/queries");

async function getUsernames(req, res) {
  const searchString = req.query.search
  console.log(searchString)
  const usernames = searchString ? await db.searchUsernames(searchString) : await db.getAllUsernames();
  console.log("Usernames: ", usernames);
  res.send("Usernames: " + usernames.map(user => user.username).join(", "));
}

async function createUsernameGet(req, res) {
  // render the form

}

async function createUsernamePost(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
}

async function renderDelete(req, res) {
  res.render("delete", {});
}

async function deleteNames(req, res) {
  await db.deleteUsernames()
  res.redirect("/");
}

module.exports = {
  getUsernames,
  createUsernameGet,
  createUsernamePost,
  renderDelete,
  deleteNames
};