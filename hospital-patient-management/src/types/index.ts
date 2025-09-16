export interface PatientData {
    id: string;
    name: string;
    age: number;
    procedures: string[];
}

export interface ChecklistItem {
    id: string;
    description: string;
    completed: boolean;
}