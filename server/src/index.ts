import express from "express";

const app = express();
const port = process.env.SERVER_PORT || 3002;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "UP" });
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

export default app;
