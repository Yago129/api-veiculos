const express = require("express");
const router = express.Router();
const carroController = require("../controllers/carroController");

router.post("/", carroController.create);
router.get("/", carroController.findAll);
router.get("/:id", carroController.findOne);
router.put("/:id", carroController.update);
router.delete("/:id", carroController.delete);

module.exports = router;