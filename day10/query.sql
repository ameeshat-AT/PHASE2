---1)select all employees whose role is editor
select * from employees where role='editor';
---2)select the users who book equipment of id 2;
select distinct u.id,u.name,u.email from employees u join booking b on u.id=b.user_id where b.equipment_id=2;
---3)select users who provide  the right to use resources
select *from employees where id in(select approver_id from approvals);
---4)select the users who has more than one complete booking
select u.id,u.name,u.email from employees u join booking b on u.id=b.user_id where b.status='complete' group by u.id,b.status  having count(b.id)>1;
---5)select the tickets booked before 2026 and status is pending 
select * from booking where start_date<'2026-01-01' and status='pending';
---6)select the equipment catogory does n't have an maintenance record
select * from catogories where id in(select e.catogory_id from equipment e left join maintenance_record m on e.id=m.equipment_id where m.equipment_id is null);
---7)select the users whose requst for using equipment is approved
select * from employees where id in(select b.user_id from booking b join approvals a on b.id=a.booking_id where a.decesion='approve');
---8) select all booking whose status is in-progress
select * from booking where status='in-progress';
---9)select all role have more than 1 employee
select role from employees group by role having count(id)>1;
---10)select all the completed booking in ascending order of their end date
select * from booking where status='complete' order by end_date ASC