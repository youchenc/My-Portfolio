import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();

// Read all contacts
router.route("/api/contacts").get(contactCtrl.list);

// Find contact by ID
router.param("contactId", contactCtrl.contactByID);
// Read, update, or delete one contact
router
  .route("/api/contacts/:contactId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, contactCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, authCtrl.isAdmin, contactCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, authCtrl.isAdmin, contactCtrl.remove);

// Create a contact
router.route("/api/contacts").post(contactCtrl.create);

// Read, update, or delete one contact
//router.route("/api/contacts/:contactId").get(contactCtrl.read);
//router.route("/api/contacts/:contactId").put(contactCtrl.update);
//router.route("/api/contacts/:contactId").delete(contactCtrl.remove);

// Delete all contacts
router.route("/api/contacts").delete(contactCtrl.removeAll);
export default router;
