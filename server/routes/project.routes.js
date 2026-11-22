import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();


// Read all projects
router.route("/api/projects").get(projectCtrl.list);

// Find project by ID
router.param("projectId", projectCtrl.projectByID);
// Read, update, or delete one project
router
  .route("/api/projects/:projectId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, projectCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, projectCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, projectCtrl.remove);

// Create a project
router.route("/api/projects").post(projectCtrl.create);

// Read, update, or delete one project
//router.route("/api/projects/:projectId").get(projectCtrl.read);
//router.route("/api/projects/:projectId").put(projectCtrl.update);
//router.route("/api/projects/:projectId").delete(projectCtrl.remove);

// Delete all projects
router.route("/api/projects").delete(projectCtrl.removeAll);
export default router;
