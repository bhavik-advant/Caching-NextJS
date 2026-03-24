// import sql from 'better-sqlite3';

// const db = new sql('messages.db');

// function initDb() {
//   db.exec(`
//     CREATE TABLE IF NOT EXISTS messages (
//       id INTEGER PRIMARY KEY, 
//       text TEXT
//     )`);
// }

// initDb();

// export function addMessage(message) {
//   db.prepare('INSERT INTO messages (text) VALUES (?)').run(message);
// }

// export function getMessages() {
//   console.log('Fetching messages from db');
//   return db.prepare('SELECT * FROM messages').all();
// }
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import { cache } from "react";
import { unstable_cache } from "next/cache";

let db;

async function initDb() {
  db = await open({
    filename: "./messages.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT, 
      text TEXT
    )
  `);
}

// initialize once
const dbPromise = initDb();

export async function addMessage(message) {
  await dbPromise;

  return db.run(
    "INSERT INTO messages (text) VALUES (?)",
    [message]
  );
}

export const getMessages = unstable_cache(cache(async function getMessages() {
  await dbPromise;

  console.log("Fetching messages from db");

  return db.all("SELECT * FROM messages");
}),['messages'],{
  tags : ['msg'],
})