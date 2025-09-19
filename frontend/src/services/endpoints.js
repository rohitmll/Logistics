const endpoints = {
  auth: {
    login: `/auth/login`,
    logout: `/auth/logout`,
    registration: `/auth/register`,
    authMe: `/auth/me`,
  },
  vehicle: {
    add: `/vehicles`,
    available: `/vehicles/available`,
  },
  booking: {
    create: `/bookings`,
  },
};

export default endpoints;
