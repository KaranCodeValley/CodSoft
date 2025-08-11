import { Router } from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { getAdminJobs, getAllJobs, getJobById, postJob } from "../controllers/job.controllers.js";


const router = Router();

router.route("/post").post(isAuthenticated,postJob)
router.route("/all").get(getAllJobs)
router.route("/getadminjobs").get(isAuthenticated,getAdminJobs)
router.route("/get/:id").get(isAuthenticated,getJobById)

export default router;