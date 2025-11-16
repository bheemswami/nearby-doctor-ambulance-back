
export default {
  Base: '/api',
  Users: {
    Base: '/users',
    Get: '/all',
    Add: '/add',
    Update: '/update',
    Delete: '/delete/:id',
  },
  Doctors: {
    Base: '/doctors',
  },
  Ambulance: {
    Base: '/ambulances',
  },
  Common: {
    Base: '/common',
  }
} as const;
