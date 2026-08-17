# to create a table in database 
``` 
 create table tablename(
    col1 type,
    col2 type,
    .
    .
    .
    coln type
);
```

 # if col1 is the priamry key of the table and it is autoincreament, col2 is a unique key(value cant't be duplicate) and the value of he col3 not equal to null then we create the table as
```
 create table tablename(
    col1 type generated always as identity primary key,
    col2  type unique,
    col3 type NOT NULL,
    .
    .
    .
 )
```
 # To insert value to table 
```
 insert into tablename(col1,col2....,coln) values(val1),(val2),....(valn);
```
 # select all rows in a table
```
 select * from tablename;
```
 # select specific col satisfying perticular condition
```
 select colname from table name where condition;

eg:select name from employee where salary>1000
```
 # sort all rows in ASC|DES order 
 ```
  select * from tablename order by [asc|desc]
```
# sort and retrive first n rows 

```
select * from tablename order by desc limit n

```

#  limit the value of a perticular col using CHECK

```
create table student(
    name varchar(20) primary key,
    mark INTEGER,
    status varchar(5) CHECK( status in('pass','fail'))
)
```