import fs from 'node:fs/promises';
import { readStorage, view, detete, updateStatus, assign, createTiket } from "../services.ts";

const filePath='./ticket.json';
describe("Ticket services",()=>{
    beforeEach(async()=>{
        try{
            await fs.unlink(filePath);
        }
        catch{}
    })
    test('should create a ticket',async()=>{
        const newTicket=await createTiket({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null})
        expect(newTicket).toEqual({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null})
    });
    test('should list tiket',async()=>{
        await createTiket({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null});
        await createTiket({"id":"122","title":"firstTask","description":"Adding two numbers","priority":"low","status":"pending","assignee":null});
        const tickets=await readStorage();
        expect(tickets.length).toBe(2)
        expect(tickets[1].description).toBe("Adding two numbers")
    })
    test('should get a tiketBy id',async()=>{
        await createTiket({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null});
        await createTiket({"id":"122","title":"firstTask","description":"Adding two numbers","priority":"low","status":"pending","assignee":null});
        const ticket=await view("122");
        expect(ticket).toEqual({"id":"122","title":"firstTask","description":"Adding two numbers","priority":"low","status":"pending","assignee":null})
    })
    test('should delete ticket successfully',async()=>{
        await createTiket({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null});
        await createTiket({"id":"122","title":"firstTask","description":"Adding two numbers","priority":"low","status":"pending","assignee":null});
        const tickets=await detete("122");
        expect(tickets?.length).toBe(1)
    })
    test('should assign name correctly',async()=>{
        await createTiket({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null});
        const ticket=await assign('121',"Athul");
        expect(ticket).toEqual({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":"Athul"})

    })
    test('should update status correctly',async()=>{
        await createTiket({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"pending","assignee":null});
        const ticket=await updateStatus('121',"completed");
        expect(ticket).toEqual({"id":"121","title":"newTitle","description":"This is the new Task","priority":"low","status":"completed","assignee":null})

    })
})