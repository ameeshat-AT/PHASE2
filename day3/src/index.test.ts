import request from 'supertest';
import { server } from './router.ts';
import fs from 'node:fs/promises';
import { jest, describe, test, expect, beforeEach } from '@jest/globals';
let virtualDb: any[] = [];
beforeAll(() => {
    jest.spyOn(fs, 'readFile').mockImplementation(async (filePath, options) => {
        return JSON.stringify(virtualDb);
    });

    jest.spyOn(fs, 'writeFile').mockImplementation(async (filePath, data, options) => {
        virtualDb = JSON.parse(data as string);
        return;
    });
});
describe('Task API Integration test', () => {
    beforeEach(() => {
        virtualDb = [
            { id: '101', description: "initial Task", completed: true },
            { id: '102', description: "newTask", completed: false }
        ];
    })

    const testTask = {
        id: '4',
        desciption: "Task for multiply two numbers",
        completed: false
    };
    test('POST/tasks should create a new task and return 201', async () => {
        const res = await request(server).post('/tasks').send(testTask).set('content-Type', 'application/json');
        expect(res.statusCode).toBe(201);
        expect(res.body[0].message).toBe('Here are the info of newly added task details');
        expect(res.body[1]).toEqual(testTask);
    });
    test('Get/task should retrieve all tasks and return 200', async () => {
        const res = await request(server).get('/tasks')
        expect(res.statusCode).toBe(200);
        expect(res.body[0].message).toBe('Here are the list of tasks');
    });
    test('Get/task/id should retrieve a single task by id', async () => {
        const res = await request(server).get('/tasks/101')
        expect(res.statusCode).toBe(200);
        expect(res.body[0].message).toBe('Here are details of user:101');
        expect(res.body[1][0]).toEqual({ id: '101', description: "initial Task", completed: true });
    });
    test('Delete/tasks/id should delete the item by id and provide the new task list ', async () => {
        const res = await request(server).delete('/tasks/102')
        expect(res.statusCode).toBe(200);
        expect(res.body[0].message).toEqual('user deleted successfully new userlist:')
    });
    test('should return 404 if deleting an item which is not exist in the file', async () => {
        const res = await request(server).delete('/tasks/109')
        expect(res.statusCode).toBe(404)
    });
    test('PATCH/tasks/id successfully update the task by id', async () => {
        const res = await request(server).patch('/tasks/101').send({ 'completed': false })
        expect(res.statusCode).toBe(200);
        expect(res.body[0].message).toBe('Updated task details');
        expect(res.body[1][0].completed).toBe(false);
    })
})