import * as service from "@src/services/DoctorService";
import { successResponse, errorResponse } from "@src/common/ApiResponse";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import messages from "@src/common/constants/Messages";
import { deleteUploadedImage } from "@src/common/util/Helper"

const getDoctors = async (req: any, res: any) => {
  try {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    const result = await service.getDoctors(page, limit);

    const resData = {
      data: result.data ?? [],
      page,
      limit,
      total: result.total ?? 0
    }
    return successResponse(req, res, HttpStatusCodes.OK, messages.doctor.fetched, resData);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

const getDoctorById = async (req: any, res: any) => {
  try {
    const { id } = req.params;

    const data = await service.getDoctor(id);
    if (!data) {
      return successResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.doctor.notFound);
    }
    return successResponse(req, res, HttpStatusCodes.OK, messages.doctor.fetched, data);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.doctor.notFound, err);
  }
};

const createDoctor = async (req: any, res: any) => {
  try {
    const body = req.body;
    const file = req.file;

    const payload = {
      name: body.name,
      description: body.description,
      location: body.location,
      latitude: Number(body.latitude),
      longitude: Number(body.longitude),
      specialization: body.specialization,
      experience: Number(body.experience),

      image: file ? `/uploads/doctors/${file.filename}` : null,
    };

    const data = await service.createDoctor(payload);
    //const data = await service.createDoctor(req.body);
    return successResponse(req, res, HttpStatusCodes.OK, messages.doctor.created, data);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

const updateDoctor = async (req: any, res: any) => {
  try {
    const body = req.body;
    const file = req.file;
    const id = body.id || 0;

    let image = null;
    if (file) {
      image = `/uploads/doctors/${file.filename}`;
      deleteUploadedImage(body.uploaded_image);
    }
    const payload = {
      name: body.name,
      description: body.description,
      location: body.location,
      latitude: Number(body.latitude),
      longitude: Number(body.longitude),
      specialization: body.specialization,
      experience: Number(body.experience),
      image,
    };

    const data = await service.updateDoctor(id, payload);
    return successResponse(req, res, HttpStatusCodes.OK, messages.doctor.updated, data);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

const deleteDoctor = async (req: any, res: any) => {
  try {
    const { id } = req.params;

    const doctor = await service.getDoctor(id);

    if (doctor?.image) {
      deleteUploadedImage(doctor.image);
    }

    await service.deleteDoctor(id);
    return successResponse(req, res, HttpStatusCodes.OK, messages.doctor.deleted, doctor);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

export {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor
}