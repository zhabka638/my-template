const { MongoClient } = require('mongodb');

var data = require("./data.js").data;

// Адрес подключения к локальному серверу MongoDB
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Название базы данных проекта Linux 2026
const dbName = 'linux2026';

async function main() {
  await client.connect();
  console.log('Connected successfully to server');

  const db = client.db(dbName);
  const collection = db.collection('distros');

  // Засеиваем коллекцию данными из data.js
  const insertResult = await collection.insertMany(data);
  console.log('Inserted documents =>', insertResult);

  return 'done.';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());
