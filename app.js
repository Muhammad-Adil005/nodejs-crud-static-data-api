// console.log('Hello World');

// //✅ Correct Version (Using const)
// const sayHello = function(name) {
//     console.log('Hello ' + name);
// }

// sayHello('Adil Shinwari');

// // If we want to create the same above function without const

// function sayHello1(age){
//     console.log(`I am ${age} year old`);
// }
// sayHello1(26);

// Lets Create a simple Get Api's using Express

const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Enviroment Variable is used for to update the static value of the Port
// PORT
const port = process.env.PORT || 3000;

// Dummy Data for Just Testing Purpose later on will work with MongoDB
let users = [
    { id: 1, name: 'Adil Shiwari' },
    { id: 2, name: 'Ahmed Khan' }
];


app.get('/', (req, res)=>{
    res.send('Say Hello AdilShinwari from Landikotal and adil is programmer');
    });


app.get('/users', (req, res) => {
    res.status(200).json(users);
});



// POST - Create Data
app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.status(201).json({
        message: 'User Created Successfully',
        user: newUser
    });
});


// PUT - Update Data
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: 'User Not Found'
        });
    }

    user.name = req.body.name;

    res.status(200).json({
        message: 'User Updated Successfully',
        user
    });
});

// DELETE - Delete Data
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            message: 'User Not Found'
        });
    }

    users.splice(userIndex, 1);

    res.status(200).json({
        message: 'User Deleted Successfully'
    });
});


    app.listen(port, ()=>
        console.log(`App is Listening on Port ${port} .........`
    ));

    // now after adding scripts into package.json we can run our project like this
    // Profesional Way
    //  npm start // this is for node app.js
    // npm run dev  // this is for nodemon app.js