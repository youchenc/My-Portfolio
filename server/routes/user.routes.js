import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();

// Read all users (admin only)
router.route("/api/users").get(authCtrl.requireSignin, authCtrl.isAdmin, userCtrl.list);

// Find contact by ID
router.param("userId", userCtrl.userByID);
// Read, update, or delete one contact
router
  .route("/api/users/:userId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, authCtrl.isAdmin, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.remove);

// Create a contact
router.route("/api/users").post(userCtrl.create);

// Read, update, or delete one contact
//router.route("/api/users/:userId").get(userCtrl.read);
//router.route("/api/users/:userId").put(userCtrl.update);
//router.route("/api/users/:userId").delete(userCtrl.remove);

// Delete all contacts
router.route("/api/users").delete(userCtrl.removeAll);
export default router;

