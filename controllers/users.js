import {v4 as uuidv4} from 'uuid';
const users = [];


export const getUsers = function(req,res){
    console.log(users);
    res.send(users);

};

export const createUser = (req,res)=>{
    console.log("POST reached");

    const user =  req.body;
    const userId = uuidv4();
    const userWithId = { ...user, id:userId}
    users.push(userWithId);

    res.send(`user with the name : ${user.firstName} to the database`);


};

export const updateUser = (req,res)=>{
    const {id} = req.params;
    const {firstName, lastName , age } = req.body;

    const user = users.find((user) => user.id===id);
    if(user){
    if(firstName) {
        user.firstName = firstName;
    }
    if(lastName){
        user.lastName = lastName;
    }
    if(age){
        user.age = age;

    }
}
    res.send("User Updated");

    
};

export const getUser = (req,res)=>{
     const params = req.params.id;
     console.log(params);
    res.send("ThE GET ID ROUTE");
};


export const deleteUser = (req,res)=>{

    const userId = req.params.id;
    users.filter((user) => user.id!=userID);
    res.send("user deleted");

};

