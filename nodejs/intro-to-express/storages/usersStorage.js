// storages/usersStorage.js

const { search } = require("../routes/authorRouter");

// This class lets us simulate interacting with a database.
class UsersStorage {
  constructor() {
    this.storage = {};
    this.id = 0;
    this.makeTestUsers()
  }

  makeTestUsers() {
    this.addUser({
      firstName: "test1", 
      lastName: "test1", 
      email: "a@b.com",
      age: 18, 
      bio: "lorem ipsum"})
    this.addUser({
      firstName: "test2", 
      lastName: "test2", 
      email: "a@b.com",
      age: 18, 
      bio: "lorem ipsum"})
    this.addUser({
      firstName: "test3", 
      lastName: "test3", 
      email: "a3@b.com",
      age: 41, 
      bio: "lorem apsum ipsum"})
    this.addUser({
      firstName: "taste4", 
      lastName: "taste4", 
      email: "a@b.com",
      age: 18, 
      bio: "lorem ipsum"})
  }

  addUser({ firstName, lastName, email, age, bio }) {
    const id = this.id;
    this.storage[id] = { id, firstName, lastName, email, age, bio };
    this.id++;
  }

  getUsers() {
    return Object.values(this.storage);
  }

  getUser(id) {
    return this.storage[id];
  }

  searchUsers(searchString) {
    return Object.values(this.storage).filter(obj => {
      return obj.firstName.includes(searchString) || obj.lastName.includes(searchString) ||
      obj.bio.includes(searchString) || obj.email.includes(searchString) || String(obj.age).includes(searchString)
    })
  }

  updateUser(id, { firstName, lastName }) {
    this.storage[id] = { id, firstName, lastName, email, age, bio };
  }

  deleteUser(id) {
    delete this.storage[id];
  }
}
// Rather than exporting the class, we can export an instance of the class by instantiating it.
// This ensures only one instance of this class can exist, also known as the "singleton" pattern.
module.exports = new UsersStorage();
