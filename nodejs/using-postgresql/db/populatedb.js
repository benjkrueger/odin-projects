#! /usr/bin/env node

const { Client } = require("pg");
const { argv } = require('node:process');

const SQL = `
INSERT INTO messageBoard (text, username, added) 
VALUES
  ('Bryan Message', 'Bryan', 'now'),
  ('Odin Message', 'Odin', 'now'),
  ('Damon Message', 'Damon', 'yesterday');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: `postgresql://${argv[2]}:${argv[2]}@localhost:5432/top_users`,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
