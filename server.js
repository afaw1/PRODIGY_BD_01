const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();

app.use(express.json());
const users = {};

//create

app.post('/users', (req,res) => {
    try{
        const {name, email, age} =req.body;
        if (!name || !email || !age){
            return res.status(400).json({error:`All Feilds are required`});
        }
        if (!email.includes('@') ||!email.includes('.')){
            return res.status(400).json({error: `Please provide a vailid email address` });
        }
        if (typeof age !== 'number' || age < 0 || age > 150){
            return res.status(400).json({error:`Age must be between 0 and 150`});
        }

        const id = uuidv4();
        users[id]={id: id, name: name, email: email, age: age};
        res.status(201).json({
            message: `User created successfully`,
            user: users[id]
        });
    } catch(error) {
        res.status(500).json({
            error:`Server Error`
        });
    }
});

//read all users
app.get('/users',(req, res)=> {
    const allusers = Object.values(users);
    res.status(200).json({
        count: allusers.length,
        users:allusers
    });
});

//read single user by id
app.get('/users/:id', (req,res)=>{
    const userid = req.params.id;
    const user = users[userid];
    if(!user){
        return res.status(404).json({error: `User not found`});
    }

    res.status(200).json(user);
});

//Update

app.put('/users/:id', (req,res)=>{
    const userid = req.params.id;
    const user = users[userid];

    if(!user){
        return res.status(404).json({error: `User not found`});
    }
    const {name, email, age} =req.body;
    if(name) user.name = name;
     if (email) {
        // Validate email if provided
        if (!email.includes('@') || !email.includes('.')) {
            return res.status(400).json({
                error: 'Please provide a valid email address'
            });
        }
        user.email = email;
    }
     if (age) {
        // Validate age if provided
        if (typeof age !== 'number' || age < 0 || age > 120) {
            return res.status(400).json({
                error: 'Age must be a number between 0 and 120'
            });
        }
        user.age = age;
    }
    res.status(200).json({
        message: 'User updated successfully',
        user: user
    });
});

//Delete

app.delete('/users/:id',(req,res)=>{
    const userid = req.params.id;
    const user = users[userid];

    if (!user) {
        return res.status(404).json({
            error: 'User not found'
        });
    }
    delete users[userid];
    res.status(200).json({
        message:`User deleted successfully`
    });
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running!`);
    console.log('POST   /users     - Create a new user');
    console.log('GET    /users     - Get all users');
    console.log('GET    /users/:id - Get a specific user');
    console.log('PUT    /users/:id - Update a user');
    console.log('DELETE /users/:id - Delete a user');
});