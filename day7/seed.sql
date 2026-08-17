insert into
    USERS (name, email, role)
values
    ('Albin', 'albin@gmail.com', 'admin'),
    ('Aleena', 'aleena@gmail.com', 'editor'),
    ('dhilshad', 'dhilshad@gmail.com', 'superAdmin'),
    ('vivek', 'vivek@gmail.com', 'editor');

insert into
    CUSTOMERS (name, email)
values
    ('A', 'a@gmail.com'),
    ('B', ''),
    ('C', 'c@gmail.com'),
    ('D', 'd@gmail.com');

insert into
    CATOGORIES (name, description)
Values
    (
        'Technical support',
        'software bugs,application crash,error message'
    ),
    (
        'Billing and invoice',
        'invoice update,refund request,subscription renewals'
    ),
    (
        'Account access',
        'password reset,2FA issues and locked profiles'
    ),
    (
        'Hardware Issues',
        'pysical equipment malfunction,broken devices'
    );

insert into
    TICKETS (
        customers_id,
        carogory_id,
        title,
        description,
        priority
    )
Values
    (
        1,
        2,
        'broken screen',
        'my laptop screen is broken',
        'low'
    ),
    (2, 3, 'software bug', 'unable to load', 'low'),
    (
        3,
        1,
        'applicarion crash',
        'unable to use the services of an application',
        'high'
    );

insert into
    COMMENTS (ticket_id, user_id, body)
values
    (1, 1, 'initial comments'),
    (1, 2, 'second commants'),
    (2, 3, 'third command');

insert into
    ASSIGNMENT (ticket_id, user_id)
values
    (1, 2),
    (2, 4),
    (3, 1);

insert into
    STATUS_HISTORY (ticket_id, status, changed_by)
values
    (1, 'open', 2),
    (3, 'inprogress', 1),
    (2, 'resolved', 4)