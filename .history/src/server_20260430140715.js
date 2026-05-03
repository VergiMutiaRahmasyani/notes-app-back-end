import express from 'express';

const app = express();
const PORT = 3000;
const host = 'localhost';

app.listen(PORT, () => {
  console.log(`Server running at http://${host}:${port}`);
});