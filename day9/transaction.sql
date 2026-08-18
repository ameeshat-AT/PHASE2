BEGIN;
update ASSIGNMENT set ticket_id=6 where user_id=3;
insert into STATUS_HISTORY (ticket_id,status,changed_by) values(6,'inprogress',3);
insert into comments (ticket_id,user_id,body) values(6,3,'ticket assigned to dhilshad');
COMMIT;

BEGIN;
update ASSIGNMENT set ticket_id=5 where user_id=3;
insert into STATUS_HISTORY (ticket_id,status,changed_by) values(5,'open',1);
SAVEPOINT first_c_point;
---for deliberate failure use an invalid userid
insert into comments (ticket_id,user_id,body) values(6,999,'ticket assigned to dhilshad');
ROLLBACK to first_c_point;
insert into comments (ticket_id,user_id,body) values(5,3,'ticket assigned to dilshad');
COMMIT;
