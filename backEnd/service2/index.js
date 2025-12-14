const express = require("express");
const crypto = require("crypto");

const app = express();
app.use(express.json());
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
app.get("/api/divination", async (req, res) => {
  await sleep(1000);
  const cookieVal = crypto.randomBytes(16).toString("hex");
  res.cookie("divination_session", cookieVal, {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    path: "/",
    sameSite: "Lax",
  });
  res.json({
    data: "大吉",
    message: "Hello from service2 on port 5000",
    time: new Date().toISOString(),
  });
});

app.post("/api/submit", (req, res) => {
  const { userName } = req.body;
  res.json({ receivedUserName: userName });
});

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`service2 listening on http://localhost:${PORT}`)
);
