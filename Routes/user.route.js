const express = require("express");
const router = express();
const upload = require("../Middelwares/multer")
const {
  Signup,
  Login,
  Profile,
  adminAccess,
  UpdateProfileImage
} = require("../Controllers/auth");
const { verify, adminAuthorized, verifyOTP } = require("../Middelwares/auth.middleware");
const { validate } = require("../utils/validate")
const {
  registerValidator,
  loginValidator,
} = require("../Validator/auth.validator");

router.post("/signup", upload.single("profileImage"), registerValidator, validate, Signup);
router.post("/login", upload.none(), loginValidator, validate, Login);
router.get("/profile", verify, Profile);
router.patch(
  "/updateimage",
  verify,
  upload.single("profileImage"),
  UpdateProfileImage
);
router.get("/admin", verify, adminAuthorized, adminAccess);
router.post("/verifyotp", verifyOTP);
module.exports = router;
