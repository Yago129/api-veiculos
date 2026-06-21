const express = require("express");
const router = express.Router();
const marcaController = require("../controllers/marcaController");

router.post("/", marcaController.create);
router.get("/", marcaController.findAll);
router.get("/:id", marcaController.findOne);
router.put("/:id", marcaController.update);
router.delete("/:id", marcaController.delete);

module.exports = router;