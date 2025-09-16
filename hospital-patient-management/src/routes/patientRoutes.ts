import { Router, Application } from 'express'; // Importe 'Application' aqui
import { PatientController } from '../controllers/patientController';

const router = Router();
const patientController = new PatientController();

router.post('/patients', patientController.createPatient.bind(patientController));
router.put('/patients/:id/procedures', patientController.updateProcedures.bind(patientController));
router.post('/patients/:id/checklist', patientController.manageChecklist.bind(patientController));
router.delete('/patients/:id/checklist/:itemId', patientController.manageChecklist.bind(patientController));
router.patch('/patients/:id/checklist/:itemId/complete', patientController.manageChecklist.bind(patientController));

export const setPatientRoutes = (app: Application) => { // Corrija o tipo do parâmetro 'app'
    app.use('/api', router);
};