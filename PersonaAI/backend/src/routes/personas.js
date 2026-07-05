const express = require('express');
const { listPersonas } = require('../personas');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ personas: listPersonas() });
});

module.exports = router;
