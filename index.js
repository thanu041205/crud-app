const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [];

app.post('/students', (req, res) => {
  let name = req.body.name;
  let age = req.body.age;
  let department = req.body.department;
  let year = req.body.year;

  let student = {
    name: name,
    age: age,
    department: department,
    year: year
  };

  students.push(student);
  res.send('Student added');
});

app.get('/students', (req, res) => {
  res.json(students);
});

app.put('/students/:id', (req, res) => {
  let id = req.params.id;

  students[id].name = req.body.name;
  students[id].age = req.body.age;
  students[id].department = req.body.department;
  students[id].year = req.body.year;

  res.send('Student updated');
});

app.delete('/students/:id', (req, res) => {
  let id = req.params.id;
  students.splice(id, 1);
  res.send('Student deleted');
});

app.listen(PORT, () => {
  console.log('Server running on port 3000');
});