const messages = {
  doctor: {
    fetched: "Doctors fetched successfully",
    created: "Doctor created successfully",
    updated: "Doctor updated successfully",
    deleted: "Doctor deleted successfully",
    notFound: "Doctor not found",
  },

  ambulance: {
    fetched: "Ambulances fetched successfully",
    created: "Ambulance created successfully",
    updated: "Ambulance updated successfully",
    deleted: "Ambulance deleted successfully",
    notFound: "Ambulance not found",
  },

  nearby: {
    fetched: "Nearby doctors and ambulances fetched successfully",
    noResults: "No nearby results found",
  },

  validation: {
    failed: "Validation failed",
  },

  server: {
    error: "Something went wrong, please try again.",
  },

  common: {
    failed: "Failed",
    success: "Success",
    created: "Data saved successfully",
    updated: "Data updated successfully",
    deleted: "Data deleted successfully",
    seedSuccess: "Database reset & demo data seeded successfully.",
    seedFailed: "Seeding failed.",
  }
} as const;

export default messages;
