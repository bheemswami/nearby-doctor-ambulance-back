import db from "@src/common/db";
import * as ambulanceService from "@src/services/AmbulanceService";
import * as doctorService from "@src/services/DoctorService";
import { successResponse, errorResponse } from "@src/common/ApiResponse";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import messages from "@src/common/constants/Messages";

const searchNearby = async (req: any, res: any) => {
  try {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 50);

    // get doctors and ambulances
    const doctors = await doctorService.getDoctors(page, limit);
    const ambulances = await ambulanceService.getAmbulances(page, limit);

    // unify both results
    const finalList: any[] = [];

    // Doctors
    doctors.data.forEach((doc: any) => {
      finalList.push({
        _id: String(doc.id),
        type: "doctor",
        name: doc.name || doc.title,
        address: doc.location || "",
        location: {
          type: "Point",
          coordinates: [Number(doc.longitude) || 0, Number(doc.latitude) || 0]
        }
      });
    });

    // Ambulances
    ambulances.data.forEach((amb: any) => {
      finalList.push({
        _id: String(amb.id),
        type: "ambulance",
        name: amb.title,
        address: amb.location || "",
        location: {
          type: "Point",
          coordinates: [Number(amb.longitude) || 0, Number(amb.latitude) || 0]
        }
      });
    });

    return successResponse(req, res, HttpStatusCodes.OK, messages.nearby.fetched, finalList);

  } catch (err) {
    return errorResponse(req, res,HttpStatusCodes.BAD_REQUEST, messages.nearby.noResults, err);
  }
};

const dashboardStats = async (req: any, res: any) => {
  try {
    const lat = Number(req.query.lat ?? 0);
    const lng = Number(req.query.lng ?? 0);
    const radius = Number(req.query.radius ?? 5)

    const totalDoctors = await doctorService.countDoctors();
    const totalAmbulances = await ambulanceService.countAmbulances();
    const totalRecords = totalDoctors + totalAmbulances;

    let totalNearbyDoctors = 0;
    let totalNearbyAmbulances = 0;

    if (lat && lng) {
      totalNearbyDoctors = await doctorService.getNearbyDoctors(lat, lng, radius);
      totalNearbyAmbulances = await ambulanceService.getNearbyAmbulances(lat, lng, radius);
    }

    const totalNearbyRecords = totalNearbyDoctors + totalNearbyAmbulances;
    const stats = {
      totalDoctors,
      totalAmbulances,
      totalRecords,
      totalNearbyDoctors,
      totalNearbyAmbulances,
      totalNearbyRecords,
    };

    return successResponse(req, res, HttpStatusCodes.OK, messages.common.success, stats);

  } catch (err) {
    return errorResponse(req, res,HttpStatusCodes.BAD_REQUEST, messages.common.failed, err);
  }
};

const seedRecords = async (req: any, res: any) => {
  try {
    db.cleanDb();
    db.seed();

    return successResponse(req, res, HttpStatusCodes.OK, messages.common.seedSuccess, {data: 'success'});

  } catch (err) {
    return errorResponse(req, res,HttpStatusCodes.BAD_REQUEST, messages.common.seedFailed, err);
  }
};
export {
  searchNearby,
  dashboardStats,
  seedRecords,
}