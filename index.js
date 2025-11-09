import 'dotenv/config';
import express from 'express';

const PORT = process.env.PORT || 3000;

const app = express();

app.get('/', (req,res) => {
  res.status(200).json({
    msg: "Hello World"
  });
});

app.listen(PORT, () => {
  console.log(`app is listening on port: ${PORT}`);
});