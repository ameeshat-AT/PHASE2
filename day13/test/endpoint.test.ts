import {describe,test,expect,beforeEach,jest} from '@jest/globals';
import request from 'supertest';
import { addTicket, deleteTicket, updateTicket } from '../queries';
import { mockReset } from 'jest-mock-extended';

const mockReadData=jest.fn();
const mockAddTicket=jest.fn();
const mockView=jest.fn();
const mockUpdate=jest.fn();
const mockDelete=jest.fn();
jest.unstable_mockModule('../queries.ts',()=>({
    readData:mockReadData,
    addTicket:mockAddTicket,
    view:mockView,
    updateTicket:mockUpdate,
    deleteTicket:mockDelete
    
}));
const {app}=await import('../app');
describe('Ticket EndPoint Test',()=>{
    const mockTicket={
         id: 1,
    customers_id: 101,
    catogory_id: 5,
    title: 'Test Ticket',
    description: 'Fix the login page bug',
    status: 'open',
    priority: 'high',
    };

    beforeEach(()=>{
        mockReadData.mockReset();
        mockAddTicket.mockReset();
        mockView.mockReset();
        mockDelete.mockReset();
        mockUpdate.mockReset();
    });

    test('Get/tickets should return all tickets with metadata',async()=>{
        
        (mockReadData as any).mockResolvedValue({tickets:[mockTicket],totalCount:1})
        const res=await request(app).get('/tickets')
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('metadata')
        expect(res.body.data).toEqual([mockTicket])
    });

    test('Get/tickets should fallback to the defeault page size if the input is invalid',async()=>{
        (mockReadData as any).mockResolvedValue({tickets:[],totalCount:0});
        const res=await request(app).get('/tickets?pageSize=-5&page=0');
        expect(res.status).toBe(200);
        expect(res.body.metadata.pageSize).toBe(10);
        expect(res.body.metadata.currentPage).toBe(1);
    })

    test('Get/tickets should cap tickets to 100 max',async()=>{
        (mockReadData as any).mockResolvedValue({tickets:[],totalCount:0});
        const res=await request(app).get('/tickets?pageSize=200');
        expect(res.body.metadata.pageSize).toBe(100)
    });

    test('Get/tickets should return status code 500 if the path is incorrect',async()=>{
        const res=await request(app).get('/ticket');
        expect(res.status).toBe(404)
    });

    test('POST/tickets should succesfully write tickets',async()=>{
        const res=await request(app).post('/ticket/1').send(mockTicket)
        expect(res.status).toBe(201);
        expect(res.body[0].message).toEqual('ticket addedd successfully added ticket details')
    })

    test('GET/tickets/:id should give the details of a single ticket by id',async()=>{
        (mockView as any).mockResolvedValue(mockTicket)
        const res=await request(app).get('/tickets/1');
        expect(res.status).toBe(200);
        expect(res.body).toEqual(mockTicket)

    })

    test('Get/ticket/:id should give a status code 404 since it the route is not present',async()=>{
        const res=await request(app).get('/ticket/2');
        expect(res.status).toBe(404)
    })

    test('PATCH/tickets/:id should update the data',async()=>{
        const updatedData={...mockTicket,status:'in-progress'};
       (mockUpdate as any).mockResolvedValue(updatedData)
        const res=await request(app).patch('/tickets/1').send({status:'in-progress'})
        expect(res.status).toBe(200);
        expect(res.body).toEqual(updatedData)
    });

    test('DELETe/tickets/:id sucessfully deleted the ticket correspond to the data',async()=>{
        const res=await request(app).delete('/tickets/1');
        expect(res.status).toBe(200);
        expect(mockDelete).toHaveBeenCalled();
    })

    test('Delete an invalid user return error',async()=>{
        (mockDelete as any).mockRejectedValue(new Error('cant delete item'));
        const res=await request(app).delete('/tickets/4654');
        expect(res.status).toBe(500)
    })
})