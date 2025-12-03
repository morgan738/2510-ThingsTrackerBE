const pg = require("pg");
const client = new pg.Client("postgres://localhost/thing_tracker_db");

const seed = async () => {
  const SQL = `
        DROP TABLE IF EXISTS things;
        DROP TABLE IF EXISTS users;
        CREATE TABLE users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) UNIQUE
        );

        CREATE TABLE things(
            id SERIAL PRIMARY KEY,
            name VARCHAR(100),
            user_id INTEGER REFERENCES users(id)
        );

        INSERT INTO users(name) VALUES ('morgan');
        INSERT INTO users(name) VALUES ('jerrad');
        INSERT INTO users(name) VALUES ('tyler');
        INSERT INTO users(name) VALUES ('alyssa');

        INSERT INTO things(name, user_id) VALUES('cake', NULL);
        INSERT INTO things(name, user_id) VALUES('car', (SELECT id FROM users WHERE name='jerrad'));
        INSERT INTO things(name, user_id) VALUES('pancake', (SELECT id FROM users WHERE name='tyler'));
        INSERT INTO things(name, user_id) VALUES('chess set', (SELECT id FROM users WHERE name='alyssa'));
        INSERT INTO things(name, user_id) VALUES('aquaphor', (SELECT id FROM users WHERE name='tyler'));
    `;

  await client.query(SQL);
};

module.exports = {
  seed,
  client,
};
