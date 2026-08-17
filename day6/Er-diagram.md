```mermaid
erDiagram

users{
    INTEGER id PK
    TEXT name
    TEXT email UK
    TEXT role
    TIMESTAMP created_at
}

customers{
    INTEGER id PK
    TEXT name
    Text email UK
    TIMESTAMP created_at
}

catogories{
    INTEGER id pk
    TEXT name UK
    TEXT description
}

comments{
    INTEGER id PK
    INTEGER ticket_id FK
    INTEGER user_id FK
    TEXT body
    TIMESTAMP created_at
}

tickets{
    INTEGER id PK
    INTEGER customer_id FK
    INTEGER catogory_id FK
    TEXT tiltle
    TEXT description
    TEXT status
    TIMESTAMP created_at
    TIMESTAMP updated_at
}

assignment{
    INTEGER id PK
    INTEGER ticket_id FK
    INTEGER user_id FK
    TEXT body
    TIMESTAMP assigned_at
}

status_history{
    INTEGER id PK
    INTEGER ticket_id FK
    TEXT status
    INTEGER changed-by FK
    TIMESTAMP changed_at
}

customers ||--o{tickets :creates
catogories ||--o{tickets :classifies
tickets ||--o{ assignment:has
tickets ||--o{ comments:has
users ||--o{comments:write
users ||--o{assignment:assigned_to
tickets||--o{status_history :has
users||--o{status_history :change