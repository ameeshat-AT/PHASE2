BEGIN;
update approvals set approver_id=1 where decesion='reject';
insert into employees(name,email,role) values('arya','arya@gmail.com','editor');
COMMIT;

BEGIN ;
update approvals set approver_id=4 where decesion='reject';
insert into equipment(name,catogory_id) values('new item',24);
ROLLBACK;
