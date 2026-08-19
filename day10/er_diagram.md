```mermaid
erDiagram

employees{
 INTEGER id PK
 TEXT name 
 TEXT email UK
 TEXT role
}

equipment{
 
INTEGER id PK
TEXT name
TEXT catogory
TEXT type
}

catogories{
INTEGER id PK
TEXT name
}

booking{
INTEGER id PK
INTEGER equipment_id FK
INTEGER eployee_id FK
TIMESTAMP start_date
TIMESTAMP end_date
TEXT status
}

approvals{
INTEGER id PK
INTEGER booking_id FK
INTEGER approver_id FK
TEXT decesion
}

maintenance_record{
 INTEGER id PK
 INTEGER equipment_id FK
 TIMESTAMP start_date 
 TIMESTAMP end_date
 TEXT issue_description
}

catogories||--o{equipment:"contains"
employees||--o{booking :"places"
equipment||--o{maintenance_record :"undergo"
equipment||--o{booking: "is reserved in"
booking||--o{approvals: "requires"
employees||--o{approvals:"authorization"