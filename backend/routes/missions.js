const express = require('express')
const router = express.Router()

// In-memory store for missions (replace with DB later)
let missions = []

router.get('/', (req, res) => {
  res.json(missions)
})

router.post('/', (req, res) => {
  const mission = req.body
  mission.id = Date.now()
  missions.push(mission)
  res.status(201).json(mission)
})

module.exports = router
