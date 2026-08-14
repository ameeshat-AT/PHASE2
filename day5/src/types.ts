export type priorityLevel = "high" | "low" | "medium";
export type currentStatus = 'pending' | 'completed'
export interface Type {
    id: string,
    title: string,
    description: string,
    priority: priorityLevel,
    status: currentStatus,
    assignee: string | null
};