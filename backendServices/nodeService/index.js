const express = require('express')
const app = express()

app.get('/health', (_, res) => {
    res.json({ ok: true })
})

app.listen(4000, () => {
    console.log("Node Service Running On http://localhost:4000")
})