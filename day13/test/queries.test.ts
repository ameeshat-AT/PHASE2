import { describe, test, expect, beforeEach, jest } from '@jest/globals';
import { type PrismaClient } from '@prisma/client/extension';
import { mockDeep, mockReset } from 'jest-mock-extended';

const prismaMockInstance = mockDeep<PrismaClient>();

jest.unstable_mockModule('../lib/prisma', () => ({
  prisma: prismaMockInstance,
}));

const { readData, addTicket, view, updateTicket, deleteTicket } = await import('../queries');

describe('Ticket Service Tests', () => {
  const sampleTicket = {
    id: 1,
    customers_id: 101,
    catogory_id: 5,
    title: 'Test Ticket',
    description: 'Fix the login page bug',
    status: 'OPEN',
    priority: 'HIGH',
  };

  beforeEach(() => {
    mockReset(prismaMockInstance);
  });

  test('readData should return tickets and total count', async () => {
    prismaMockInstance.$transaction.mockResolvedValue([ [sampleTicket], 1 ]);
    prismaMockInstance.ticket.findMany.mockResolvedValue(sampleTicket as any);
    prismaMockInstance.ticket.count.mockResolvedValue(1);
    const result = await readData({
      where: { status: 'OPEN' },
      skip: 0,
      take: 10,
      orderBy: { id: 'asc' },
    });

    expect(result.tickets).toEqual([sampleTicket]);
    expect(result.totalCount).toBe(1);
    expect(prismaMockInstance.$transaction).toHaveBeenCalled()
    expect(prismaMockInstance.ticket.findMany).toHaveBeenCalledWith({
         where: { status: 'OPEN' },
      skip: 0,
      take: 10,
      orderBy: { id: 'asc' }
    })
  });

  test('addTicket should insert and return new ticket',async()=>{
    prismaMockInstance.ticket.create.mockResolvedValue(sampleTicket);
     const inputData = { ...sampleTicket, id: '1' };
    // const inputData={...sampleTicket,id:'1'}
    const result=await addTicket(inputData)
    expect(result).toEqual(sampleTicket);
    expect(prismaMockInstance.ticket.create).toHaveBeenCalledTimes(1)
  });
  
test('view should fetch a single ticket by id',async()=>{
  prismaMockInstance.ticket.findUnique.mockResolvedValue(sampleTicket);
  const result=await view(1);
  expect(result).toEqual(sampleTicket);
  expect(prismaMockInstance.ticket.findUnique).toHaveBeenCalledWith({where:{id:1}})
})

test('update Ticket should return the updated ticket',async()=>{
  const updated={...sampleTicket,status:'in-progress'};
  prismaMockInstance.ticket.update.mockResolvedValue(updated);
  const result=await updateTicket(1,'in-progress');
  expect(result).toEqual(updated);
  expect(prismaMockInstance.ticket.update).toHaveBeenCalledWith({where:{id:1},data:{status:'in-progress'}})
})

test('delete Ticket should successfully delete the ticket',async()=>{
  const result=await deleteTicket(1)
  expect(prismaMockInstance.ticket.delete).toHaveBeenCalledWith({where:{id:1}})
})

test('deleteTicket should throw error when database fails',async()=>{
  prismaMockInstance.ticket.delete.mockRejectedValue(new Error('database connection is failed'));
  await expect(deleteTicket(1)).rejects.toThrow('database connection is failed')
})




//   test('deleteTicket should throw error when database fails', async () => {
//     prismaMockInstance.ticket.delete.mockRejectedValue(new Error('DB Connection Failed'));

//     await expect(deleteTicket(1)).rejects.toThrow('DB Connection Failed');
//   });
});
