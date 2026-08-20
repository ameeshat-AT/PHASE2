drop table if exists users CASCADE;

drop table if exists customers CASCADE;

drop table if exists catogories cascade;

drop table if exists ticket cascade;

drop table if exists assignment cascade;

drop table if exists status_history cascade;

create table
    users (
        id integer generated always as identity primary key,
        name varchar(20) not null,
        email varchar(20) not null UNIQUE,
        role varchar(10) not null
    );

create table
    customers (
        id integer generated always as identity primary key,
        name varchar(20) not null,
        email varchar(20) unique
    );

create table
    catogories (
        id integer generated always as identity primary key,
        name varchar(20) not null,
        description text
    );

create table
    ticket (
        id integer primary key,
        customers_id integer not null references customers (id),
        catogory_id integer not null references catogories (id),
        title varchar(20) not null,
        description text not null,
        status varchar(20) not null check (status in ('open', 'in-progress', 'resolved')),
        priority varchar(20) not null check (priority in ('low', 'high', 'medium'))
    );

create table
    assignment (
        id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        ticket_id INTEGER NOT NULL REFERENCES ticket (id),
        user_id INTEGER NOT NULL REFERENCES USERS (id)
    );

create table
    status_history (
        id integer generated always as identity primary key,
        ticket_id integer not null references ticket (id),
        status varchar(20) not null check (status in ('open', 'in-progress', 'resolved')),
        changed_by integer not null references users (id),
        changed_at timestamp not null default CURRENT_TIMESTAMP
    );