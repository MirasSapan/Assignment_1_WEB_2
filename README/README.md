# BMI Calculator

**Assignment 1 — Server-Side Programming with Node.js**

**Name:** Sapan Miras  
**Group:** SE-2509

## Goal

I built a web page that calculates body mass index (BMI). The user enters a weight in kilograms and a height in meters. The server calculates the BMI and sends the result back to the browser.

## 1. Set up the project

I created a folder for the project and ran these commands in it:

```sh
npm init -y
npm install express
```

The first command created `package.json`. The second installed Express.

![Terminal showing project setup and Express installation](screenshots/1.webp)

## 2. Start the server

I ran `node server.js` and opened <http://localhost:3000>. At first, Express could not find `public/index.html` because the folder name had an extra space at the end. I renamed the folder to `public`. The last line in the screenshot shows the server running on port 3000.

![File path error and server restart on port 3000](screenshots/2.webp)

## 3. Create the form

When the browser asks for `GET /`, Express sends it `public/index.html`. The form has two fields, weight and height. Clicking **Calculate BMI** sends both values to `POST /calculate-bmi`.

![HTML form with weight and height fields and a submit button](screenshots/3.webp)

## 4. Check the input

Both fields are required. I tested each one by entering a negative number. First, I entered **−10 kg** for weight. The browser asked me to enter a value of at least 0.01.

![Browser warning for a negative weight](screenshots/4.webp)

Then I entered **90 kg** for weight and **−90 m** for height. This time the warning appeared on the height field.

![Browser warning for a negative height](screenshots/5.webp)

The server also checks the input. It uses `express.urlencoded()` to read the form values from `req.body`. If either value is missing, is not a finite number, or is zero or less, the server returns an error.

## 5. Calculate and show the result

The server divides weight by height squared: `BMI = weight / (height × height)`. It picks a category using the full BMI value, then shows the number with two decimal places.

| BMI | Category | Color |
|---|---|---|
| Below 18.5 | Underweight | Blue |
| 18.5 to below 25 | Normal weight | Green |
| 25 to below 30 | Overweight | Yellow |
| 30 or above | Obese | Red |

In my test, the result was **22.16**. The page showed **Normal weight** in green. I could click **Calculate again** to return to the form.

![Result page showing a BMI of 22.16 and Normal weight](screenshots/6.webp)

## 6. Style the page

I used `public/style.css` to add space between the fields and give the button and results their colors. The form is up to 420 pixels wide and gets narrower on small screens. Express serves this file at `/static/style.css`.

![CSS for the page layout and form spacing](screenshots/7.webp)

## What I learned

I learned how a form sends data to a Node.js server and how the server returns a result. Fixing the folder name and the CSS link helped me understand how Express finds files and how the browser requests them.

## Run the project

With Node.js installed, open a terminal in the project folder and run:

```sh
npm install
node server.js
```

Open <http://localhost:3000> in a browser.
