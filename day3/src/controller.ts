import fs from "node:fs/promises";
import url from 'url';
import path from 'path'
import { IncomingMessage, ServerResponse } from 'http';
interface Task {
    id: string;
    description: string;
    completed: boolean;
};
async function loadConfiguration() {
    try {
        const isTest=process.env.NODE_ENV==='test';
        const file_path=isTest?path.join(import.meta.dirname,'./user.json'):path.join(import.meta.dirname,'./tasks.json')
        const rawData = await fs.readFile(file_path, 'utf-8');
        const config = JSON.parse(rawData);
        return config;
    }
    catch (e) {
        console.log(`faileds to read:${e}`);
        return null;
    }
}

//get users
export const getUsers = async (req: IncomingMessage, res: ServerResponse) => {
    // const reqUrl=url.parse(req.url||'',true);

    const configuredData = await loadConfiguration();
    let response = [{
        "message": "Here are the list of tasks"
    }, configuredData];
    res.statusCode = 200;
    res.setHeader('content-Type', "application/json");
    res.end(JSON.stringify(response))
}
//post new user info
export const createUser = (req: IncomingMessage, res: ServerResponse) => {
    let body = '';
    req.on('data', (chunk) => {
        body += chunk;
    });
    req.on('end', async () => {
        try {
            const newUser = JSON.parse(body);
            const existingUsers = await loadConfiguration();
            existingUsers.push(newUser);
            await writeTask(existingUsers);
            let response = [{
                "message": "Here are the info of newly added task details"
            }, newUser];
            res.statusCode = 201;
            res.setHeader('content-Type', "application/json");
            res.end(JSON.stringify(response))
        }
        catch (e) {
            res.statusCode = 400;
            res.setHeader('content-Type', "application/json");
            res.end(JSON.stringify({ error: "invalid json formate" }))
        }
    })
}
async function writeTask(tasks: Task[]): Promise<void> {
    const isTest=process.env.NODE_ENV;
    const file_path=isTest?path.join('PHASE2','./user.json'):path.join(__dirname,'./tasks.json')
    const data = JSON.stringify(tasks, null, 2)
    await fs.writeFile('./file_path', data, 'utf-8');
}
export const getUser = async (req: IncomingMessage, res: ServerResponse, id: string) => {
    const configuredData: Task[] = await loadConfiguration();
    const data = configuredData.filter(user => user.id === id)
    let response = [{
        "message": `Here are details of user:${id}`
    }, data];
    res.statusCode = 200;
    res.setHeader('content-Type', "application/json");
    res.end(JSON.stringify(response))
}
export const changeUser = async (req: IncomingMessage, res: ServerResponse, id: string) => {
    let body = '';
    req.on('data', (chunk) => {
        body += chunk;
    });
    req.on('end', async () => {
        try {
            const newUser = JSON.parse(body);
            const existingUsers: Task[] = await loadConfiguration();
            const newUserList = existingUsers.map(user => {
                if (user.id === id) {
                    return { ...user, ...newUser }
                }
                return user;
            })
            await writeTask(newUserList);
            let response = [{
                "message": "Updated task details"
            }, newUserList];
            res.statusCode = 200;
            res.setHeader('content-Type', "application/json");
            res.end(JSON.stringify(response))
        }
        catch (e) {
            res.statusCode = 400;
            res.setHeader('content-Type', "application/json");
            res.end(JSON.stringify({ error: "invalid json formate" }))
        }
    })
}

export const deleteUser = async (req: IncomingMessage, res: ServerResponse, id: string) => {
    const configuredData: Task[] = await loadConfiguration();
    const data = configuredData.filter(user => user.id !== id);
    await writeTask(data);
    if (configuredData.length === data.length) {
        let response = [{
            "message": `user not exist in the  userlist:`
        }, data];
        res.statusCode = 404
        res.setHeader('content-Type', "application/json");
        res.end(JSON.stringify(response))
    }
    else {
        let response = [{
            "message": `user deleted successfully new userlist:`
        }, data];
        res.statusCode = 200;
        res.setHeader('content-Type', "application/json");
        res.end(JSON.stringify(response))
    }

}
