const express = require("express");
const router = express.Router();
const motoController = require("../controllers/motoController");

router.post("/", motoController.create);
router.get("/", motoController.findAll);
router.get("/:id", motoController.findOne);
router.put("/:id", motoController.update);
router.delete("/:id", motoController.delete);

module.exports = router;