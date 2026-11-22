import express from "express";
import educationCtrl from "../controllers/education.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();


// Read all education
router.route("/api/educations").get(educationCtrl.list);

// Find education by ID
router.param("educationId", educationCtrl.educationByID);
// Read, update, or delete one education
router
  .route("/api/educations/:educationId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, educationCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, educationCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, educationCtrl.remove);

// Create a education
router.route("/api/educations").post(educationCtrl.create);

// Read, update, or delete one education
//router.route("/api/educations/:educationId").get(educationCtrl.read);
//router.route("/api/educations/:educationId").put(educationCtrl.update);
//router.route("/api/educations/:educationId").delete(educationCtrl.remove);

// Delete all education
router.route("/api/educations").delete(educationCtrl.removeAll);
export default router;

