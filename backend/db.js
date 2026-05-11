const mysql = require('mysql2');

const db = mysql.createConnection({
  host: "34.172.113.167",
  user: "admin",
  password: "mypassword",
  database: "notes_123230074",
});

db.connect(err => {
  if (err) {
    console.error(err);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = db;