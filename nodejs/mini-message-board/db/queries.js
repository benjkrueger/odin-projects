const pool = require("./pool");

async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messageBoard");
  return rows;
}

async function addMessage(message, username, date) {
  await pool.query("INSERT INTO messageBoard (text, username, added) VALUES ($1, $2, $3)", [message, username, date]);
}

async function getMessageById(id) {
  const { rows } = await pool.query(`SELECT * FROM messageBoard WHERE id = ${id}`);
  return rows;
}

async function searchUsernames(searchString) {
  const { rows } = await pool.query(`SELECT * FROM usernames WHERE username like '%${searchString}%'`);
  return rows;
}

async function insertUsername(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

async function deleteUsernames() {
  const {rows} = await pool.query("DELETE FROM usernames");
  return rows
}

module.exports = {
  getAllMessages,
  addMessage,
  getMessageById,
  deleteUsernames
};
