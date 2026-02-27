// simple script to print SQLite tables to console
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');

function dump(table) {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM ${table}`, [], (err, rows) => {
      if (err) reject(err);
      else {
        console.log(`\n=== ${table.toUpperCase()} ===`);
        console.table(rows);
        resolve();
      }
    });
  });
}

(async () => {
  try {
    await dump('menus');
    await dump('reviews');
    await dump('bookings');
  } catch (e) {
    console.error(e);
  } finally {
    db.close();
  }
})();