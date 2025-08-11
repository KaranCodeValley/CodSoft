import { Router } from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { getCompany, getCompanyById, RegisterCompany, updateCompany } from "../controllers/company.controllers.js";
import { singleUpload } from "../middleware/multer.js";

const router = Router();

router.route("/register").post(isAuthenticated,RegisterCompany);
router.route("/get").get(isAuthenticated,getCompany);
router.route("/get/:id").get(isAuthenticated,getCompanyById);
router.route("/update/:id").put(isAuthenticated,singleUpload,updateCompany);

export default router;