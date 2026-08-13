import type { Request, Response, NextFunction } from "express";
import { readStorage, createTask, getTaskById, updateTask, deleteTask } from './services.ts';
interface Task {
    id: string;
    description: string;
    completed: unknown;
};
//get users
export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
         console.log('reading');
        const configuredData: Task[] = await readStorage();
        console.log(configuredData);
        res.status(200).json([{
            "message": "Here are the list of tasks"
        }, configuredData])
    }
    catch (error) {
        next(error)
    }
}

//post new user info
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id, description, completed } = req.body as Task;
        if (!id || !description) {
            res.status(400).json({ error: "Missing required data properties" });
            return
        }
        const iscompleted=completed===true||completed==="true";
        const newTask = await createTask({ id, description, completed:iscompleted });
        res.status(201).json([{ 
            message: "Task created successfully"}, 
          newTask 
        ]);
    }
    catch (err) {
        next(err)
    }
}
export const getUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params as { id: string };
        const task = await getTaskById(id);
        res.status(200).json([{ message: `Here are details of user:${id}` }, [task || {}]]);
    } catch (err) {
        next(err);
    }
}
export const changeUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params as { id: string };
        const updatedTask = await updateTask(id, req.body);
        if (!updatedTask) {
            res.status(404).json({ error: "Task not found" });
            return;
        }
        res.status(200).json([{ message: "Updated task details" }, [updatedTask]]);
    } catch (err) {
        next(err);
    }
}

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params as { id: string };
        const updatedList = await deleteTask(id);
        if (!updatedList) {
            res.status(404).json([{ message: "user not exist in the  userlist:" }, await readStorage()]);
            return;
        }
        res.status(200).json([{ message: "user deleted successfully new userlist:" }, updatedList]);
    } catch (err) {
        next(err);
    }

}

