# create a single record

```
const user=await prisma.users.create({
    data:{
        name:"aleena",
        email:"aleena@gmail.com"
    },
});
```

# create multiple record

```
const usersData=await prisma.users.createMany({
    data:[{name:"ab",email:"ab@gmail.com"},{name:"bc",email:"bc@gmail.com"}],
    skipDuplicate:true;
});  //in usersData it just return the number of records created here it return 2
```
# create and return multiple record
```
const usersData=await prisma.users.createManyAndReturn({
    data:[{name:"ab",email:"ab@gmail.com"},{name:"bc",email:"bc@gmail.com"}],
    skipDuplicate:true;
});  //in usersData it  return the newly created data
```
# Get record by unique field

```
const data=await prisma.users.findUnique({
    where :{email:"abcd@gmail.com"},
});
```
# Get all record

``` 
const data=await prisma.users.findMany();

```
# Filter record 

```
const newdata=await prisma.users.findMany({
    where:{
           email: { endsWith: "prisma.io" },
    posts: { some: { published: false } },
    }
}
);

```

# update record

``` 
const updateUser=await prisma.users.update({
    where:{id:1},
    data:{name:newName}
});
```
# for updating multiple record use updateMany and for update and return multiple record use updateManyAndReturn

# delete record

```
const deletedUser=await prisma.users.delete({
    where:{
        name:'a'
    },
});

we can use deleteMany for deleting multiple records

```