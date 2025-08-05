//Import Express 
const express = require('express')
//Create port
const PORT = 3000;

const fs = require ("fs")
//import uuid
const { v4: uuid} = require ('uuid');
//Import Database
const studentDB = require('./studentDB.json');
//Initiate your Express
const app = express();
//Use the Express body-parser
app.use(express.json());
//Wecome page res.
app.get('/', (req, res)=>{
    res.send('Welcome to Festac Hub')
});

const writeToDB = (content) => {
    fs.writeFile ('./studentDB.json', JSON.stringify(content, null, 2), 'utf-8', (error, data) =>{
        if (error) {
            console.log('Error writing to file', error)
        } else {
            data
        }

    })
}

//create a new student
app.post('/create-student', (req, res)=>{
    console.log('Request Body:', req.body);

    const { name, isMarried, role, gender, age} = req.body;
    const student = {
        id: uuid(),
        name,
        role,
        gender,
        age,
        isMarried
    };
    studentDB.push(student);
    //Invoke the write to DB function
    writeToDB(studentDB);

    res.status(201).json({
        mesage: "Student created successfully",
        data: student
    })
});

//Get All student
app.get('/students', (req, res)=> {
    if (studentDB.length > 0) {
        res.status(200).json({
            message: 'All student in this Database',
            data: studentDB
        })
    }else {
        res.status(200).json({
            message: 'No student available'
        })
    }
});

//Get a student
app.get('/student/:id', (req,res)=> {
    const studentId =req.params.id; 
    const student = studentDB.find((student) => student.id === studentId)
    if (!student) {
        res.student(404).json({
            message: 'Student not found'
        })
    } else {
        res.status(404).json({
            message: 'Student found',
            data: student
        })
    }
});

//Update a student
app.put('/student/:id', (req, res) => {
    //Get the student ID from the params
     const studentId = req.params.id; 
     //Extract the required fields from the request body
     const { name, isMarried, role, gender, age} = req.body;
     //Find the particuler student by their ID
    const studentIndex = studentDB.find((student) => student.id === studentId)
    //Check if the student does not exist
    if (studentIndex === -1 ) {
        res.student(404).json({
            message: 'Student not found'
        })
    } else {
        //Update the studentdata if Exist
        const updateData = {
            name,
            role,
            gender,
            age,
            isMarried
        };
        const update = {...studentDB[studentIndex], ...updateData};

        console.log(studentDB[studentIndex])
        res.status(200).json({
            message: 'Student updated successfully',
            data: studentDB[studentIndex]
        })  
    }
});

//Delete a student
app.delete('/student/:id', (req, res) => {
    const studentId = req.params.id;
    const studentIndex = studentDB.findIndex((student) => student.id === studentId)
    if (studentIndex === -1) {
        res.status (404).json ({
            message: 'Student not Found',
        });
    } else {
        studentDB.splice(studentIndex, 2);
        writeToDB(studentDB);
        console.log('StudentDB after deleting', studentDB);

        res.status(200).json({
            message: "Student deleted successfully",
        });
    }
});

app.use(express.json());


//Listen to a PORT
// app.listen(3000, ()=>{
//     console.log(`Server s running on PORT`, 3000)
// })
//OR

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT, ${PORT}`);
})


