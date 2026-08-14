import fs from 'node:fs/promises';
import request from 'supertest';
import {app} from '../app.ts';
import { application } from 'express';
import {jest} from '@jest/globals'
let virtualDb:any[]=[];
beforeAll(()=>{
    jest.spyOn(fs,'readFile').mockImplementation(async(filePath,options)=>{
        return JSON.stringify(virtualDb);
    });
    jest.spyOn(fs,'writeFile').mockImplementation(async(filePath,data,option)=>{
        virtualDb=JSON.parse(data as string);
        return;
    });
});
describe("Day5 API test",()=>{
    beforeEach(()=>{
        virtualDb=[{"id":"111","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":"a"},{"id":"151","title":"multiple","description":"multiply two numbers","priority":"low","status":"pending","assignee":null},{"id":"121","title":"add","description":"adding two numbers","priority":"medium","status":"pending","assignee":null},{"id":"131","title":"last task","description":"This is the last task","priority":"high","status":"pending","assignee":null}]
    })
    const testTask={"id":"100","title":"Title","description":"This is the Task","priority":"high","status":"pending","assignee":null}
    test('POST should create a new task and returned 201',async()=>{
        const res=await request(app).post('/tickets/100').send(testTask).set('content-type','application/json')
        expect(res.statusCode).toBe(201);
        expect(res.body[1]).toEqual(testTask)
    })
    test('POST should return 404 page note foud if route is incorrect',async()=>{
        const res=(await request(app).post('/task').send(testTask))
        expect(res.statusCode).toBe(404)
        expect(res.body).toEqual("404 Page Not Found");
    })
    test('POST should return validation error and status code 400 if pass invalid data',async ()=>{
        const res=await request(app).post('/tickets/100').send({"id":"100","title":"","description":"This is the Task","priority":"hgh","status":"pend","assignee":123})
        expect(res.statusCode).toBe(400)
        expect(res.body.err).toEqual("validation error")
    
    })
    test('GET/tickets should display all tikets',async()=>{
        const res=await request(app).get('/tickets')
        expect(res.statusCode).toBe(200)
        expect(res.body[1]).toEqual(virtualDb)
    })
     test('GET should return 404 page note foud if route is incorrect',async()=>{
        const res=await request(app).get('/ticket')
        expect(res.statusCode).toBe(404)
        expect(res.body).toEqual("404 Page Not Found");
    })
    test('GET/tickets/:id should display the details of the specific tickets',async()=>{
        const res=await request(app).get('/tickets/111')
        expect(res.statusCode).toBe(200)
        expect(res.body[1][0]).toEqual({"id":"111","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null})
    })
    test('GET/tickets/:id shold return error with status 500 if id is invalid',async()=>{
        const res=await request(app).get('/tickets/157')
        expect(res.statusCode).toBe(500)
    })
    test('GET/tickets/:id should return 404 page note foud if route is incorrect',async()=>{
        const res=await request(app).get('/tickes/111')
        expect(res.statusCode).toBe(404)
        expect(res.body).toEqual("404 Page Not Found");
    })
    test('DELETE/tickets/:id should delete the corresponding ticket',async()=>{
        const res=await request(app).delete('/tickets/111')
        expect(res.statusCode).toBe(200)
        expect(res.body[0].message).toEqual("user deleted successfully new userlist:")
    })
    test('GET/tickets/:id shold return error with status 500 if id is invalid',async()=>{
        const res=await request(app).delete('/tickets/157')
        expect(res.statusCode).toBe(500)
    })
    test('GET/tickets/:id should return 404 page note foud if route is incorrect',async()=>{
        const res=await request(app).delete('/tickes/111')
        expect(res.statusCode).toBe(404)
        expect(res.body).toEqual("404 Page Not Found");
    })
    test('PATCH/tickets/:id will update the status of the corresponding ticket',async()=>{
        const res=await request(app).patch('/tickets/111').send({status:"completed"})
        expect(res.statusCode).toBe(200);
        expect(res.body[1]).toEqual({"id":"111","title":"newTitle","description":"This is the new Task","priority":"low","status":"completed","assignee":null})
    })
    test('PATCH/tickets/:id will return error with statusCode 400 pass updations in incorrect formate',async()=>{
        const res=await request(app).patch('/tickets/111').send({status:"finish"})
        expect(res.statusCode).toBe(400);
        expect(res.body).toEqual("Validation error")
    })
    test('PATCH/tickets/:id will update the assignee  of the corresponding ticket',async()=>{
        const res=await request(app).patch('/tickets/111').send({assignee:"geetha"})
        expect(res.statusCode).toBe(200)
        expect(res.body[1].assignee).toBe("geetha")
    })
})