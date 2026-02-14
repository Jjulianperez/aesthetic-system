import app from "./app"

const PORT = 3000

app.get("/api/health", (_, res) => {
  res.json({ status: "ok" })
})

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`)
})
