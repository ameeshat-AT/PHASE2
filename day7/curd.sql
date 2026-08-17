--Query for open tickets (read ticket)
select * from TICKETS where (status='open');
select * from tickets where (priority='high');
update tickets set status='resolved' where (id=2);
select * from TICKETS where (status='resolved');
insert into tickets (customers_id,carogory_id,title,description,priority,status)values(4,1,'newtitle','this is the newly added data','medium','in-progress');
select * from tickets;
delete from tickets where (id=4);
select * from tickets;
select * from tickets order by created_at;
select * from tickets order by updated_at desc limit 2; 