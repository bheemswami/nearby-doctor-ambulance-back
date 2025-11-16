import * as service from "@src/services/AmbulanceService";
import { successResponse, errorResponse } from "@src/common/ApiResponse";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import messages from "@src/common/constants/Messages";
import { deleteUploadedImage } from "@src/common/util/Helper"

const getAmbulances = async (req: any, res: any) => {
  try {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    const result = await service.getAmbulances(page, limit);

    const resData = {
      data: result.data ?? [],
      page,
      limit,
      total: result.total ?? 0
    }
    return successResponse(req, res, HttpStatusCodes.OK, messages.ambulance.fetched, resData);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

const getAmbulanceById = async (req: any, res: any) => {
  try {
    const { id } = req.params;

    const data = await service.getAmbulance(id);
    if (!data) {
      return successResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.ambulance.notFound);
    }
    return successResponse(req, res, HttpStatusCodes.OK, messages.ambulance.fetched, data);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.ambulance.notFound, err);
  }
};

const createAmbulance = async (req: any, res: any) => {
  try {
    const body = req.body;
    const file = req.file;

    const payload = {
      title: body.title,
      description: body.description,
      location: body.location,
      latitude: Number(body.latitude),
      longitude: Number(body.longitude),
      vehicle_number: body.vehicle_number,
      driver_name: body.driver_name,

      image: file ? `/uploads/ambulance/${file.filename}` : null,
    };

    const data = await service.createAmbulance(payload);
    return successResponse(req, res, HttpStatusCodes.OK, messages.ambulance.created, data);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

const updateAmbulance = async (req: any, res: any) => {
  try {
    const body = req.body;
    const file = req.file;
    const id = body.id || 0;

    let image = null;
    if (file) {
      image = `/uploads/ambulance/${file.filename}`;
      deleteUploadedImage(body.uploaded_image);
    }
    const payload = {
      title: body.title,
      description: body.description,
      location: body.location,
      latitude: Number(body.latitude),
      longitude: Number(body.longitude),
      vehicle_number: body.vehicle_number,
      driver_name: body.driver_name,
      image,
    };

    const data = await service.updateAmbulance(id, payload);
    return successResponse(req, res, HttpStatusCodes.OK, messages.ambulance.updated, data);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

const deleteAmbulance = async (req: any, res: any) => {
  try {
    const { id } = req.params;

    const resData = await service.getAmbulance(id);

    if (resData?.image) {
      deleteUploadedImage(resData.image);
    }

    await service.deleteAmbulance(id);
    return successResponse(req, res, HttpStatusCodes.OK, messages.ambulance.deleted, resData);
  } catch (err) {
    return errorResponse(req, res, HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

export {
  getAmbulances,
  getAmbulanceById,
  createAmbulance,
  updateAmbulance,
  deleteAmbulance
}