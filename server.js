const express = require('express');
const path = require('path');

const app = express();
const port = 3000;
const publicDir = path.join(__dirname, 'public');

app.use(express.urlencoded({ extended: true }));
app.use('/static', express.static(publicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', color: 'blue' };
  if (bmi < 25) return { name: 'Normal weight', color: 'green' };
  if (bmi < 30) return { name: 'Overweight', color: 'yellow' };
  return { name: 'Obese', color: 'red' };
}

function isPositiveNumber(value) {
  return typeof value === 'string'
    && Number.isFinite(Number(value))
    && Number(value) > 0;
}

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body || {};

  if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
    return res.status(400).send(
      'Enter a valid weight and height greater than zero. <a href="/">Try again</a>'
    );
  }

  const bmi = Number(weight) / (Number(height) ** 2);
  const category = getCategory(bmi);

  res.send(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>BMI result</title>
        <link rel="stylesheet" href="/static/style.css">
      </head>
      <body>
        <main>
          <h1>Your BMI is ${bmi.toFixed(2)}</h1>
          <p class="result ${category.color}">${category.name}</p>
          <a href="/">Calculate again</a>
        </main>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});