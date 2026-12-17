const express = require("express");
const router = express.Router();
const {createMobile, getAllMobiles, getMobileByID, updateMobile,  deleteMobile } = require("../controllers/mobile.controller");


router.post("/", createMobile);
router.get("/", getAllMobiles);
router.get("/:id", getMobileByID);
router.patch("/:id", updateMobile);
router.delete("/:id", deleteMobile);



module.exports = router;







