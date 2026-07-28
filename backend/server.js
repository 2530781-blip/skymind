const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const missions = require('./routes/missions')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.use('/api/missions', missions)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`SkyMind backend listening on port ${PORT}`)
})
