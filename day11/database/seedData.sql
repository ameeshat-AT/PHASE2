insert into
    users (name, email, role)
values
    ('albin', 'albin@gmail.com', 'admin'),
    ('aleena', 'aleena@gmail.com', 'editor'),
    ('alex', 'alex@gmail.com', 'editor'),
    ('arya', ' arya@gmail.com', 'superAdmin'),
    ('anand', 'anand@gmail.com', 'editor'),
    ('swathi', ' swathi@gmail.com', 'editor');

insert into
    customers (name, email)
values
    ('vivek', 'vivek@gmail.com'),
    ('banu', 'banu@gmail.com'),
    ('geetha', 'geetha@gmail.com'),
    ('aderv', 'aderv@gmail.com'),
    ('dhilshad', 'dhilshad@gmail.com'),
    ('varsha', 'varsha@gmail.com');

insert into
    catogories (name, description)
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
    ticket (
        id,
        customers_id,
        catogory_id,
        title,
        description,
        status,
        priority
    )
values
    (
        1,
        1,
        2,
        'broken screen',
        'my laptop screen is broken',
        'open',
        'low'
    ),
    (
        2,
        2,
        3,
        'software bug',
        'unable to load',
        'resolved',
        'low'
    ),
    (
        3,
        3,
        4,
        'applicarion crash',
        'unable to use the services of an application',
        'in-progress',
        'high'
    );

insert into
    STATUS_HISTORY (ticket_id, status, changed_by)
values
    (1, 'open', 1),
    (3, 'in-progress', 1),
    (2, 'resolved', 4)