const express = require("express");
const app = express.Router();
const { client } = require("./db");

app.get("/things", async (req, res, next) => {
  const SQL = `
        SELECT *
        FROM things
    `;
  const response = await client.query(SQL);

  res.send(response.rows);
});

app.get("/users", async (req, res, next) => {
  const SQL = `
        SELECT *
        FROM users
    `;
  const response = await client.query(SQL);
  res.send(response.rows);
});

app.put("/things/:id", async (req, res, next) => {
  const SQL = `
        UPDATE things
        SET user_id = $1, name = $2
        WHERE id = $3
        RETURNING *
    `;

  const response = await client.query(SQL, [
    req.body.user_id,
    req.body.name,
    req.params.id,
  ]);
  res.send(response.rows[0]);
});

module.exports = app;
