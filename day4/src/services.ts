import fs from 'node:fs/promises';
 interface Task {
    id: string;
    description: string;
    completed: unknown;
};
export async function readStorage(): Promise<Task[]> {
    try {
        const rawData = await fs.readFile('./users.json', 'utf-8');
        const config = JSON.parse(rawData);
        return config as Task[];
    }
    catch (e:any) {
        if(e.code==='ENOENT'){
            console.log(`user.json does'nt found return empty array`);
        return [];
        }
        console.log("storage read error");
        throw e;
    }
}
export async function writeStorage(tasks: Task[]): Promise<void> {
    const data = JSON.stringify(tasks, null, 2)
    await fs.writeFile('./users.json', data, 'utf-8');
}
export async function createTask(newTask: Task): Promise<Task> {
    const tasks = await readStorage();
    tasks.push(newTask);
    console.log(newTask)
    await writeStorage(tasks);
    return newTask;
}
export async function getTaskById(id: string): Promise<Task | undefined> {
    const tasks = await readStorage();
    return tasks.find(task => id === task.id);
}
export async function updateTask(id: string, updates: Partial<Omit<Task, 'id'>>): Promise<Task | null> {
    const tasks = await readStorage();
    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) return null;

    tasks[taskIndex] = {
        ...tasks[taskIndex],
        ...updates
    };

    await writeStorage(tasks);
    return tasks[taskIndex];
}

export async function deleteTask(id: string): Promise<Task[] | null> {
    const tasks = await readStorage();
    const oriLength = tasks.length;
    const filteredTasks = tasks.filter(task => task.id !== id);
    if (oriLength === filteredTasks.length)
        return null;
    await writeStorage(filteredTasks);
    return filteredTasks;
}