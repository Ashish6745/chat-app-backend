const express = require("express");
const { registerUser } = require("../auth/registerUser");
// const { loginUser } = require("../auth/loginUser");

const router = express.Router();

router.route("/").post(registerUser);
// router.route("/login").post(loginUser);

module.exports = router;
