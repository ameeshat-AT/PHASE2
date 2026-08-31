import type { Request, Response, NextFunction } from 'express';
import { Prisma } from '../generated/prisma';
import { readData, addTicket, view, updateTicket, deleteTicket } from '../queries/queries.ts';
const max_pageSize = 100;
const Default_PageSize = 10;
const sortableField = ['id', 'title', 'status', 'priority'];
export const listTickets = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page, pageSize, status, priority, assignee, search, sortField, sortDirection } = req.query;
        const parsedPage = Math.max(1, parseInt(page as string) || 1);
        let parsedPageSize = parseInt(pageSize as string) || Default_PageSize;
        if (parsedPageSize > max_pageSize)
            parsedPageSize = max_pageSize;
        if (parsedPageSize < 1)
            parsedPageSize = Default_PageSize;
        const skip = (parsedPage - 1) * parsedPageSize;
        const whereClause: Prisma.ticketWhereInput = {};
        const statusStr = typeof status === 'string' ? status : undefined;
        const priorityStr = typeof priority === 'string' ? priority : undefined;
        const assigneeStr = typeof assignee === 'string' ? assignee : undefined;
        const searchStr = typeof search === 'string' ? search : undefined;
        if (statusStr) {
            whereClause.status = statusStr;
        }
        if (priorityStr) {
            whereClause.priority = priorityStr;
        }
        if (assigneeStr && !isNaN(Number(assigneeStr))) {
            whereClause.assignment = {
                some: {
                    user_id: Number(assigneeStr)
                }
            };
        }
        if (searchStr) {
            whereClause.OR = [
                { title: { contains: searchStr, mode: 'insensitive' } },
                { description: { contains: searchStr, mode: 'insensitive' } }
            ];
        }
        const sortFieldString = typeof sortField === 'string' ? sortField : 'id'
        const cleanSortField = sortableField.includes(sortFieldString) ? sortFieldString : 'id';
        const sortDirString = typeof sortDirection === 'string' ? sortDirection : '';
        const cleanSortDirection: 'asc' | 'desc' = ((sortDirString as string).toLowerCase() === 'desc') ? 'desc' : 'asc';
        const orderByClause = { [cleanSortField]: cleanSortDirection };

        const { tickets, totalCount } = await readData({
            where: whereClause,
            skip: skip,
            take: parsedPageSize,
            orderBy: orderByClause
        });

        // 6. Return response bundled alongside calculated page metadata layout
        const totalPages = Math.ceil(totalCount / parsedPageSize);

        res.status(200).json({
            metadata: {
                totalCount,
                totalPages,
                currentPage: parsedPage,
                pageSize: parsedPageSize,
                hasNextPage: parsedPage < totalPages,
                hasPreviousPage: parsedPage > 1
            },
            data: tickets
        });
    }

    catch (e) {
        next(e)
    }
}

export const createTicket = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        const { customers_id, catogory_id, title, description, status, priority } = req.body;
        const newTicket = await addTicket({ id, customers_id, catogory_id, title, description, status, priority })
        res.status(201).json([{ message: "ticket addedd successfully added ticket details" }, newTicket]);
    }
    catch (e) {
        next(e);
    }
}

export const viewTicket = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        const ticket = await view(Number(id));
        res.status(200).json(ticket)
    }
    catch (e) {
        next(e);
    }
}

export const statusUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        const { status } = req.body;
        console.log(status)
        const updatedTicket = await updateTicket(Number(id), status);
        res.status(200).json(updatedTicket);
    }
    catch (e) {
        next(e);
    }
}

export const deleteItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string
        const newData = await deleteTicket(Number(id))
        res.status(200).json({ 'deleted successfully deleted ticket': newData })
    }
    catch (e) {
        next(e)
    }
}