import { Router } from "express";
import * as controller from "@src/controllers/AmbulanceController";
import { validate } from "@src/middleware/validateHandler";
import {
  ambulanceCreateSchema,
  ambulanceUpdateSchema,
  ambulanceIdSchema,
} from "@src/validations/AmbulanceValidations";
import { ambulanceUpload } from "@src/middleware/multer";

const router = Router();

router.get("/", controller.getAmbulances);
router.get("/:id", validate(ambulanceIdSchema, "params"), controller.getAmbulanceById);
router.post("/add",  ambulanceUpload.single("image"), validate(ambulanceCreateSchema, 'body'), controller.createAmbulance);
router.post("/update", ambulanceUpload.single("image"), validate(ambulanceUpdateSchema), controller.updateAmbulance);
router.delete("/delete/:id", validate(ambulanceIdSchema, "params"), controller.deleteAmbulance);

export default router;
