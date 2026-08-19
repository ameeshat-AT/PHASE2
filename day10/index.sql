EXPLAIN select equipment_id from booking where status='complete';
create INDEX status_record on booking(status);
EXPLAIN select equipment_id from booking where status='complete';

EXPLAIN select booking_id from approvals where decesion='approve';
create index decesion_record on approvals(decesion);
EXPLAIN select booking_id from approvals where decesion='approve';