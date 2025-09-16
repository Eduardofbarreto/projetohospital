import { Request, Response } from 'express';
import { Patient } from '../models/patient';
import { ChecklistItem } from '../types';

export class PatientController {
    private patients: Patient[] = [];

    public createPatient(req: Request, res: Response): void {
        const { name, age, id } = req.body;
        const newPatient = new Patient(name, age, id);
        this.patients.push(newPatient);
        res.status(201).json(newPatient);
    }

    public updateProcedures(req: Request, res: Response): void {
        const { id, procedures } = req.body;
        const patient = this.patients.find(p => p.id === id);
        if (patient) {
            patient.procedures = procedures;
            res.status(200).json(patient);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    }

    public manageChecklist(req: Request, res: Response): void {
        const { id, action, item } = req.body;
        const patient = this.patients.find(p => p.id === id);
        if (patient) {
            switch (action) {
                case 'add':
                    patient.checklist.push(item);
                    break;
                case 'remove':
                    patient.checklist = patient.checklist.filter(i => i !== item);
                    break;
                case 'complete':
                    const checklistItem = patient.checklist.find(i => i === item);
                    if (checklistItem) {
                        // Logic to mark as completed (e.g., could be a property change)
                    }
                    break;
                default:
                    res.status(400).json({ message: 'Invalid action' });
            }
            res.status(200).json(patient.checklist);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    }
}