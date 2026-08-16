import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

// Do not change code above this line
// 1. Handle EMPTY date parameter (returns current time)
app.get("/api", (req, res) => {
  const date = new Date();
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// 2. Handle PROVIDED date parameter
app.get("/api/:date", (req, res) => {
  const dateString = req.params.date;
  let date;

  // Check if it's a Unix timestamp (only numbers)
  if (/^\d+$/.test(dateString)) {
    date = new Date(parseInt(dateString));
  } else {
    // Otherwise, parse it as a standard date string
    date = new Date(dateString);
  }

  // Check for invalid date
  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  // Return the correctly formatted JSON
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});
// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
