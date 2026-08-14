import fs from 'node:fs/promises';
import type{ Type,priorityLevel,currentStatus } from './types.ts';

export async function readStorage(): Promise<Type[]> {
    try {
        const rawData = await fs.readFile('./ticket.json', 'utf-8');
        return JSON.parse(rawData) as Type[];
    }
    catch (e: any) {
        if (e.code === 'ENOENT') {
            console.log("tiken.json does n't exist return empty array");
            return [];
        }
        if(e.message==='Unexpected end of JSON input')
            return [];
        throw e;
    }
}

export async function writeStorage(data: Type[]): Promise<void> {
    const newData = JSON.stringify(data);
    await fs.writeFile('./ticket.json', newData, 'utf-8')
}

export async function view(id: string): Promise<Type | undefined> {
    const tikets = await readStorage();
    const index=tikets.find(task => task.id === id);
    if(!index)
        throw "can't find index";
    return tikets.find(task => task.id === id);
}

export async function createTiket(newTask: Type): Promise<Type> {
    const tikets = await readStorage();
    tikets.push(newTask);
    await writeStorage(tikets);

    return newTask;
}

export async function updateStatus(id: string, updates:currentStatus): Promise<Type | null> {
    const tikets = await readStorage();
    const index = tikets.findIndex(tiket => tiket.id === id)
    if (index === -1)

        return null;

    tikets[index].status =updates;
    await writeStorage(tikets);

    return tikets[index];
}

export async function assign(id: string, updates:string): Promise<Type | null> {
    const tikets = await readStorage();
    const index = tikets.findIndex(tiket => tiket.id === id);
    if (index === -1)

        return null;

    tikets[index].assignee=updates;
    await writeStorage(tikets);

    return tikets[index]
}

export async function detete(id: string): Promise<Type[] | null> {
    const tikets = await readStorage();
    const newTikets = tikets.filter(tiket => tiket.id !== id)
    if (tikets.length === newTikets.length)

        throw 'id is not present';

    await writeStorage(newTikets);
    return newTikets;
}