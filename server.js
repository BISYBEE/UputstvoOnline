const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const { config } = require('./lib/config');
const { ensureSchema } = require('./lib/db');
const { registerRoutes } = require('./lib/routes');

const app = express();

app.disable('etag');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

fs.mkdirSync(config.uploadsDir, { recursive: true });

registerRoutes(app);

async function start() {
  try {
    await ensureSchema();
    console.log('SQL šema proverena/kreirana.');
  } catch (err) {
    console.error('Upozorenje — baza:', err.message);
    console.error('Proverite UPU_DB_SERVER / UPU_DB_USER / UPU_DB_PASSWORD u .env');
    console.error('Dijagnostika: npm run db');
  }

  app.listen(config.port, config.host, () => {
    console.log('');
    console.log('  Portal uputstava — test aplikacija');
    console.log('  Lokalno:  http://localhost:' + config.port);
    console.log('  Javno:    ' + config.publicUrl);
    console.log('  Uploads:  ' + config.uploadsDir);
    console.log('');
  });
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});
