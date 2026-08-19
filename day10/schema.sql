
DROP TABLE IF EXISTS employees CASCADE;
DROP table if exists equipment cascade;
drop table if exists catogories cascade;
drop table if exists booking cascade;
drop table if exists approvals cascade;
drop table if exists maintenance_record cascade;
create table employees(
    id integer generated always as identity primary key,
    name varchar(20) not null,
    email varchar(30) not null UNIQUE,
    role varchar(30) not null
);

create table catogories(
    id integer generated always as identity primary key,
    name varchar(30) not null
);

create table equipment(
    id integer generated always as identity primary key,
    name varchar(20) not null,
    catogory_id integer not null references catogories(id)
);

create table booking(
    id integer generated always as identity primary key,
    user_id integer references employees(id),
    equipment_id integer references equipment(id),
    start_date timestamp not null,
    end_date timestamp not null,
    status varchar(15) not null check(status in ('pending','in-progress','complete'))
);

create table approvals(
    id integer generated always as identity primary key,
    booking_id integer references booking(id),
    approver_id integer references employees(id),
    decesion varchar(10) check(decesion in('approve','reject'))
);

create table maintenance_record(
    id integer generated always as identity primary key,
    equipment_id integer references equipment(id),
    issue_description text not null,
    start_date timestamp not null,
    end_date timestamp ,
    check(start_date<end_date)
)