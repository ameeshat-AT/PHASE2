import type { Response, NextFunction } from 'express';
import type { authenticateRequest } from '../middleware/auth.middleware.ts';
import { Prisma } from '../generated/prisma';
import { readData, addTicket, view, updateTicket, deleteTicket } from '../queries/queries.ts';
import { prisma } from '../lib/prisma.ts';
import { createTicketInput,changeTicketStatusInput,listTicketQueryschemaInput } from '../ticketschema.ts';

const max_pageSize = 100;
const Default_PageSize = 10;
const sortableField = ['id', 'title', 'status', 'priority'];
export const listTickets = async (req: authenticateRequest, res: Response, next: NextFunction) => {
    try {
        const currentUser = req.user;
        if (!currentUser) {
            res.status(403).json({ error: "access denied" })
            return;
        }
        const { page, pageSize, status, priority, assignee, search, sortField, sortDirection } = req.query;
        const parsedPage = Math.max(1, parseInt(page as string) || 1);
        let parsedPageSize = parseInt(pageSize as string) || Default_PageSize;
        if (parsedPageSize > max_pageSize)
            parsedPageSize = max_pageSize;
        if (parsedPageSize < 1)
            parsedPageSize = Default_PageSize;
        const skip = (parsedPage - 1) * parsedPageSize;
        const whereClause: Prisma.ticketWhereInput = {};

        if (currentUser.role === 'user') {
            whereClause.customers_id = currentUser.id;
        }
        else if (currentUser.role === 'agent') {
            whereClause.assignment = {
                some: { user_id: currentUser.id }
            };
        }

        if (typeof status === 'string')
            whereClause.status = status;
        if (typeof priority === 'string')
            whereClause.priority = priority;

        if (currentUser.role === 'admin' && typeof assignee === 'string' && !isNaN(Number(assignee))) {
            whereClause.assignment = {
                some: {
                    user_id: Number(assignee)
                }
            };
        }

        if (typeof search === 'string') {
            whereClause.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } }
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

        // Return response bundled alongside calculated page metadata layout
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

export const createTicket = async (req: authenticateRequest, res: Response, next: NextFunction) => {
    try {
        const currentUser = req.user;
        if (!currentUser) {
            res.status(403).json({ error: "access denied" })
            return;
        }
        const id = req.params.id as string;
        const parsedId = Number(id);
        if (isNaN(parsedId)) {
            return res.status(400).json({ error: "invalid or missing id" });
        }
        const { customers_id, catogory_id, title, description, status, priority } = req.body as createTicketInput;
        const newTicket = await addTicket({ id, customers_id, catogory_id, title, description, status, priority })
        res.status(201).json([{ message: "ticket addedd successfully added ticket details" }, newTicket]);
    }
    catch (e) {
        next(e);
    }
}

export const viewTicket = async (req: authenticateRequest, res: Response, next: NextFunction) => {
    try {
        const currentUser = req.user;
        if (!currentUser) {
            res.status(403).json({ error: "access denied" })
            return;
        }
        const id = req.params.id as string;
        const ticketId = Number(id)
        const ticket = await view(ticketId);
        if (!ticket)
            return res.status(403).json({ error: "access denied" })
        if (currentUser.role === 'user' && ticket.customers_id !== currentUser.id)
            return res.status(403).json({ error: "access denied" });
        if (currentUser.role === 'agent') {
            const hasAssignment = await prisma.assignment.findFirst({
                where: { ticket_id: ticketId, user_id: currentUser.id }
            });
            if (!hasAssignment)
                return res.status(403).json({ error: "access denied" });
        }
        res.status(200).json(ticket)
    }
    catch (e) {
        next(e);
    }
}

export const statusUpdate = async (req: authenticateRequest, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        const { status } = req.body as changeTicketStatusInput;
        const updatedTicket = await updateTicket(Number(id), status);
        res.status(200).json(updatedTicket);
    }
    catch (e) {
        next(e);
    }
}

export const deleteItem = async (req: authenticateRequest, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id
        const newData = await deleteTicket(Number(id))
        res.status(200).json({ 'deleted successfully deleted ticket': newData })
    }
    catch (e) {
        next(e)
    }
}
