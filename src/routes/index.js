const router = require("express").Router();
const { testApi } = require("../controllers/test.controller");

router.get("/health", testApi);

module.exports = router;
