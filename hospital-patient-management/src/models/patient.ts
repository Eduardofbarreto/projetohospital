class Patient {
    id: string;
    name: string;
    age: number;
    procedures: string[];
    checklist: ChecklistItem[];

    constructor(id: string, name: string, age: number) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.procedures = [];
        this.checklist = [];
    }

    addProcedure(procedure: string) {
        this.procedures.push(procedure);
    }

    removeProcedure(procedure: string) {
        this.procedures = this.procedures.filter(p => p !== procedure);
    }

    addChecklistItem(item: ChecklistItem) {
        this.checklist.push(item);
    }

    removeChecklistItem(itemId: string) {
        this.checklist = this.checklist.filter(item => item.id !== itemId);
    }

    markChecklistItemAsCompleted(itemId: string) {
        const item = this.checklist.find(item => item.id === itemId);
        if (item) {
            item.completed = true;
        }
    }
}

interface ChecklistItem {
    id: string;
    description: string;
    completed: boolean;
}

export { Patient, ChecklistItem };