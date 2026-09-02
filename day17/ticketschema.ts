import {z} from 'zod'

export const paginationQuerySchma=z.object({
    page:z.coerce.number().int().positive().default(1),
    pageSize:z.coerce.number().int().positive().max(100).default(10)
});

export const createTicketSchema=z.object({
    customers_id:z.coerce.number().int().positive(),
    catogory_id:z.coerce.number().int().positive(),
    title:z.string().trim().max(20),
    description:z.string().trim().max(1000),
    priority:z.enum(['low','high','medium']),
    status:z.enum(['open','in-progress','resolved'])

})

export const ticketParamSchema=z.object({
    id:z.coerce.number().int().positive()
});

export const changeTicketStatusSchema=z.object({
    status:z.enum(['open','in-progress','resolved'])
})

export const listTicketQueryschema=paginationQuerySchma.extend({
    status:z.enum(['open','in-progress','resolved']).optional(),
    priority:z.enum(['low','high','medium']).optional(),
    search: z.string().optional(),
    assignedTo:z.string().optional()
})

export type createTicketInput=z.infer<typeof createTicketSchema>;
export type changeTicketStatusInput=z.infer<typeof changeTicketStatusSchema>;
export type listTicketQueryschemaInput=z.infer<typeof listTicketQueryschema>;
