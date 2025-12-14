const express = require("express");
const crypto = require("crypto");
const app = express();
app.use(express.json());
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
app.get("/api/divination", async (req, res) => {
  await sleep(500);
  const cookieVal = crypto.randomBytes(16).toString("hex");
  res.cookie("divination_session", cookieVal, {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    path: "/",
    sameSite: "Lax",
  });
  res.json({
    data: "鸿运",
    message: "Hello from service1 on port 4000",
    time: new Date().toISOString(),
  });
});

app.post("/api/submit", (req, res) => {
  const { userName } = req.body;
  res.json({ receivedUserName: userName });
});

const PORT = 4000;
// Export the app for testing. Only start the server when the file is run directly.
if (require.main === module) {
  app.listen(PORT, () =>
    console.log(`service1 listening on http://localhost:${PORT}`)
  );
}

module.exports = app;
