const express = require('express');
const { readTasks, writeTasks } = require('./fileUtils');
const crypto = ('crypto');

const app = express();
const PORT = 3000;

app.post('/tasks', (req , res) => {
    const newTaskData = req.body;
    if(!newTaskData.title){
        return res.status(400).json({message: 'El campo title es obligatorio.'});
    } try {
        const tasks = readTasks();
        const newTask = {
            id : crypto.randomBytes(4).toString('hex'),
            title : newTaskData.title,
            completed :  newTaskData.completed || false
        };
        tasks.push(newTask);
        writeTasks(tasks);
        res.status(201).json(newTask);
    } catch (error) {
        console.error(error);
        res.status(500).json ({message: 'Error al crear la tarea.'});
    }
});


app.get('/tasks', (req, res) => {
    try {
        const tasks = readTasks();
        res.json(tasks);
    } catch (error ) {
        console.error(error);
        res.status(500).json({message: 'Error al obtener las tareas.'});
    }
});

app.put('/tasks/:id', (req, res) => {
    const taskId = req.params.id;
    const updateData = req.body;

    if(!updateData.title && updateData.completed === undefined) {
        return res.status(400).json ({message: 'Se requiere al menos el campo title o completed para actualizar.'});
    }
    try {
        let tasks = readTasks();
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex === 1) {
            return res.status(404).json({message: 'Tarea no encontrada.'});
        }
        const updatedTask = {
            ...tasks[taskIndex],
            title : updateData.title !== undefined ? updateData.title : tasks[taskIndex].title, 
            completed : updateData.completed !== undefined ? updateData.completed : tasls[taskIndex].completed,
        };
        tasks[taskIndex] = updatedTask;
        writeTasks(tasks);
        res.json(updatedTask);
    } catch (error){
        console.error(error);
        res.status(500).json({message: 'Error al modificar la tarea.'});
    }
});

app.delete('/tasks/:id', (req, res) => {
    const taskId = req.params.id;
    try {
        let tasks = readTasks();
        const initialLength = tasks.length;

        if (tasks.length === initialLength) {
            return res.status(404).json({message: 'Tarea no encontrada.'});
        }
        
        writeTasks(tasks);
        res.status(204).send();
    } catch(error) {
        console.error(error);
        res.status(500).json({message: 'Error al eliminar la tarea.'});
    }
});

app.listen(PORT, () => {
    console.log(`🚀El servidor de tareas corriendo en http://localhost:${PORT} `);
    console.log(`Endpoints disponibles POST/GET /tasks, PUT/DELETE tasks/:id`);

});


