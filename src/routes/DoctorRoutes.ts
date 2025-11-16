import { Router } from "express";
import * as controller from "@src/controllers/DoctorController";
import { validate } from "@src/middleware/validateHandler";
import {
  doctorCreateSchema,
  doctorUpdateSchema,
  doctorIdSchema,
} from "@src/validations/DoctorValidations";
import { doctorUpload } from "@src/middleware/multer";

const router = Router();

router.get("/", controller.getDoctors);
router.get("/:id", validate(doctorIdSchema, "params"), controller.getDoctorById);
router.post("/add",  doctorUpload.single("image"), validate(doctorCreateSchema, 'body'), controller.createDoctor);
router.post("/update", doctorUpload.single("image"), validate(doctorUpdateSchema), controller.updateDoctor);
router.delete("/delete/:id", validate(doctorIdSchema, "params"), controller.deleteDoctor);

export default router;
