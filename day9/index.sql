select * from TICKETS where customers_id=2;
EXPLAIN select * from TICKETS where customers_id=2;
create INDEX cust_id ON TICKETS(customers_id);
EXPLAIN select * from TICKETS where customers_id=2;