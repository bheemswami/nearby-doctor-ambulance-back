import { Router } from 'express';

import Paths from '@src/common/constants/Paths';
import doctorRouter from './DoctorRoutes';
import AmbulanceRouter from './AmbulanceRoutes';
import CommonRoutes from './CommonRoutes';

const apiRouter = Router();

apiRouter.use(Paths.Doctors.Base, doctorRouter);
apiRouter.use(Paths.Ambulance.Base, AmbulanceRouter);
apiRouter.use(Paths.Common.Base, CommonRoutes);


export default apiRouter;
