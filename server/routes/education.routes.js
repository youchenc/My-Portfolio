import express from "express";
import educationCtrl from "../controllers/education.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();


// Education content is public to read.
router.route("/api/educations").get(educationCtrl.list);

router.param("educationId", educationCtrl.educationByID);
router
  .route("/api/educations/:educationId")
  .get(educationCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, educationCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, educationCtrl.remove);

router
  .route("/api/educations")
  .post(authCtrl.requireSignin, authCtrl.isAdmin, educationCtrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, educationCtrl.removeAll);
export default router;

