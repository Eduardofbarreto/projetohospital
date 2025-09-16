import express from 'express';
import { setPatientRoutes } from './routes/patientRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

setPatientRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});