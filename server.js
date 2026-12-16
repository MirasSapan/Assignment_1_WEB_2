const express = require('express');
const path = require('path');

const app = express();
const pairs = [
  {
    category: "underweight",
    image: "/static/images/underweight/IMG_2138.JPG",
    comment: "Емаа братан что с тобой, кушай по больше.\nРоналдо верит в тебя"
  },
  {
    category: "underweight",
    image: "/static/images/underweight/IMG_2143.JPG",
    comment: "ХХАААА а я кушаю. Тебе бы тоже надо."
  },
  {
    category: "underweight",
    image: "/static/images/underweight/IMG_2148.JPG",
    comment: "Кушай по больше братан.\nРоналдо это не нравится"
  },
  {
    category: "underweight",
    image: "/static/images/underweight/IMG_2153.JPG",
    comment: "Ну говорилжеее кушааать.\nСлушайся Роналдооо"
  },
  {
    category: "underweight",
    image: "/static/images/underweight/IMG_2155.JPG",
    comment: "ВООООТ ТАК я ем пельмени.\nТы тоже кушай по больше"
  },
  {
    category: "underweight",
    image: "/static/images/underweight/IMG_2158.JPG",
    comment: "УАЙЙЙЙ Я ТО ПОДУМАЛ ЭТО ВЕТКА\nКУШААЙ"
  },
  {
    category: "normal",
    image: "/static/images/normal/IMG_2137.JPG",
    comment: "Выглядишь АППИҒЕННО. Так держать.\nРоналдо гордиться тобою"
  },
  {
    category: "normal",
    image: "/static/images/normal/IMG_2140.JPG",
    comment: "Ну что за ЛЕЕЕЕВВ. Работай дальше Братиииш.\nРоналдо гордится тобой."
  },
  {
    category: "normal",
    image: "/static/images/normal/IMG_2141.JPG",
    comment: "ФАНТАСТИКА. Продолжай в томже духе.\nРоналдо любит тебя<3"
  },
  {
    category: "normal",
    image: "/static/images/normal/IMG_2145.JPG",
    comment: "УУУФФФ что за ЛЕЕЕВ. ГДЕ БАНКИ КАЧАЕШЬ?"
  },
  {
    category: "normal",
    image: "/static/images/normal/IMG_2149.JPG",
    comment: "НУУУ МООООЙЙЙЙ ТИГР"
  },
  {
    category: "normal",
    image: "/static/images/normal/IMG_2154.JPG",
    comment: "НУ КРАСАААВЕЦ"
  },
  {
    category: "overweight",
    image: "/static/images/overweight/IMG_2139.JPG",
    comment: "Ваай что за Медвежонок у нас тут. Худеть надо.\nРоналдо следит за тобой."
  },
  {
    category: "overweight",
    image: "/static/images/overweight/IMG_2146.JPG",
    comment: "ВАЙ ЧЕЗА КРАСАВЕЦ.\nРоналдо нравится такое"
  },
  {
    category: "overweight",
    image: "/static/images/overweight/IMG_2150.JPG",
    comment: "Красииво кнш. Но похудеешь станет лучше "
  },
  {
    category: "overweight",
    image: "/static/images/overweight/IMG_2157.JPG",
    comment: "А ты поднабраал с прошлого раза"
  },
  {
    category: "obese",
    image: "/static/images/obese/IMG_2142.JPG",
    comment: "Ну почему ты так братан. Худей немедленно.\nРоналдо верит в тебя"
  },
  {
    category: "obese",
    image: "/static/images/obese/IMG_2144.JPG",
    comment: "Смаааатри сынок. Гипапатам перед компом\nХУДЕЕЕЙ"
  },
  {
    category: "obese",
    image: "/static/images/obese/IMG_2147.JPG",
    comment: "ХУДЕЙ. Сидит тут считает ИМТ. \nВ зеркало преcмотрись лучше"
  },
  {
    category: "obese",
    image: "/static/images/obese/IMG_2151.JPG",
    comment: "Ну зачем ты так с собой братааан"
  },
  {
    category: "obese",
    image: "/static/images/obese/IMG_2152.JPG",
    comment: "Ну чтооо этооо братааан"
  },
  {
    category: "obese",
    image: "/static/images/obese/IMG_2156.JPG",
    comment: "Емае это что"
  }
];
const port = Number(process.env.PORT || 3000);
const publicDir = path.join(__dirname, 'public');

app.use(express.urlencoded({ extended: false }));
app.use('/static', express.static(publicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Недостаточный вес', id: 'underweight', color: 'blue' };
  if (bmi < 25) return { name: 'Нормальный вес', id: 'normal', color: 'green' };
  if (bmi < 30) return { name: 'Избыточный вес', id: 'overweight', color: 'yellow' };
  return { name: 'Ожирение', id: 'obese', color: 'red' };
}

function isPositiveNumber(value) {
  return typeof value === 'string'
    && Number.isFinite(Number(value))
    && Number(value) > 0;
}

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body || {};

  const bmi = Number(weight) / (Number(height) ** 2);
  if (!isPositiveNumber(weight) || !isPositiveNumber(height) ||
      !Number.isFinite(bmi) || bmi <= 0) {
    return res.status(400).send(page('Проверьте данные',
      '<p>Введите вес и рост в виде чисел больше нуля.</p>'));
  }

  const category = getCategory(bmi);
  const matches = pairs.filter(item => item.category === category.id);
  const pair = matches[Math.floor(Math.random() * matches.length)];
  const comment = pair.comment.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const value = bmi.toFixed(2).replace('.', ',');

  res.send(page(`Ваш ИМТ — ${value}`, `
    <p class="result ${category.color}">${category.name}</p>
    <figure>
      <img src="${pair.image}" alt="Реакция Роналдо">
      <figcaption>${comment}</figcaption>
    </figure>
  `));
});

function page(title, content) {
  return `<!doctype html>
    <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${title}</title>
        <link rel="stylesheet" href="/static/style.css">
      </head>
      <body>
        <main>
          <h1>${title}</h1>
          ${content}
          <a href="/">Рассчитать ещё раз</a>
        </main>
      </body>
    </html>`;
}

app.listen(port, '127.0.0.1', () => {
  console.log(`Калькулятор запущен на http://127.0.0.1:${port}`);
});
