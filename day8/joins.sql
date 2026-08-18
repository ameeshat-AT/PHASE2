select count(*) as ticketCount from tickets t join ASSIGNMENT a on t.id=a.ticket_id group by( status);

select t.customers_id,t.status,c.name,c.email,count(t.id) from Tickets t join CUSTOMERS c on t.customers_id=c.id where  t.status='open' group by t.status,t.customers_id,c.id  having count(t.id)>=5;

select a.user_id,u.name,u.email from ASSIGNMENT a  right join USERS u on u.id =a.user_id where a.user_id is NULL;

select * from tickets where status!='resolved' order by id ASC limit 1;

select catogory_id,priority,count(*) from tickets group by catogory_id,priority

