insert into
    employees (name, email, role)
values
    ('anamika', 'anamika@gmail.com', 'admin'),
    ('arun', 'arun@gmail.com', 'editor'),
    ('geetha', 'geetha@gmail.com', 'newone'),
    ('arhin', 'arhin@gmail.com', 'systemadmin'),
    ('fidha', 'fidha@gmail.com', 'emp'),
    ('shifan', 'shifan@gmail.com', 'admin'),
    ('sam', 'sam@gmail.com', 'editor');

insert into
    catogories (name)
values
    ('electronics'),
    ('photograpy'),
    ('hardware');

insert into
    equipment (name, catogory_id)
values
    ('camera', 2),
    ('breadboard', 3),
    ('acer laptop', 1),
    ('lense', '2'),
    ('solder', 3),
    ('mac laptop', 1);

insert into
    booking (
        user_id,
        equipment_id,
        start_date,
        end_date,
        status
    )
values
    (1, 2, '2026-11-12', '2026-12-30', 'complete'),
    (1, 3, '2026-03-10', '2026-06-17', 'in-progress'),
    (6, 3, '2026-03-08', '2026-06-10', 'complete'),
    (2, 1, '2025-11-12', '2025-12-30', 'complete'),
    (3, 2, '2026-11-12', '2026-12-30', 'in-progress'),
    (2, 4, '2026-11-12', '2026-12-30', 'complete'),
    (5, 6, '2026-08-12', '2026-09-13', 'complete'),
    (2, 5, '2025-11-12', '2026-12-30', 'pending'),
    (1, 2, '2026-11-12', '2026-12-30', 'complete');

insert into
    approvals (booking_id, approver_id,decesion)
values
    (1, 4, 'approve'),
    (3, 4, 'reject'),
    (4, 1, 'reject'),
    (6, 4, 'approve'),
    (9, 1, 'approve');

insert into
    maintenance_record (
        equipment_id,
        issue_description,
        start_date,
        end_date
    )
values
    (
        '1',
        'flash is not work',
        '2024-03-12',
        '2024-03-18'
    ),
    (
        '2',
        'short circuiting',
        '2014-02-12',
        '2014-03-01'
    ),
    (
        '4',
        'broken lense',
        '2027-08-22',
        '2027-09-08'
    ),
    (
        '5',
        'high power consumption',
        '2024-03-01',
        '2024-03-18'
    );