export function addChecklistItem(checklist: ChecklistItem[], item: ChecklistItem): ChecklistItem[] {
    return [...checklist, item];
}

export function removeChecklistItem(checklist: ChecklistItem[], itemId: string): ChecklistItem[] {
    return checklist.filter(item => item.id !== itemId);
}

export function markChecklistItemAsCompleted(checklist: ChecklistItem[], itemId: string): ChecklistItem[] {
    return checklist.map(item => 
        item.id === itemId ? { ...item, completed: true } : item
    );
}