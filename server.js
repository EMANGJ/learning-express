
const express = require('express');
const path = require('node:path');

const app = express();

const students = [
    { id: 1, name: 'Alice', course: 'Mathematics' },
    { id: 2, name: 'Bob', course: 'Computer Science' }
];

// Serve static files such as CSS and images
app.use(express.static(path.join(__dirname, 'public')));

// Homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// About page
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// Contact page
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Dynamic route: individual student
app.get('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).send('<h1>Student not found</h1><a href="/">Go home page</a>');
    }

    res.send(`
        <h1>${student.name}</h1>
        <p>Student ID: ${student.id}</p>
        <p>Course: ${student.course}</p>
        <a href="/">Back to Home page</a>
    `);
});

const PORT = 4444;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});