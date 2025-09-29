const fs = require('fs');
const path = require('path');

const TASK_FILE_PATH = path.join(__dirname, 'task.json');



function readTasks () {
    try {
        const data = fs.readFileSync(TASK_FILE_PATH,'utf-8');
        return data ? JASON.parse(data) : [];
    } catch (error) {
        if (error.code == 'ENOENT') {
            console.log ('El archivo tasks.json no existe. Se creará uno nuevo');
            return [];
        }
        console.error ('Error al leer el archivo:', error);
            return [];
        }
    
};



function writeTasks(tasks) {
    try {
        const data = JSON.stringify (tasks, null, 2);
        fs.writeFileSync (TASK_FILE_PATH, data, 'utf-8');
    } catch (error) {
        console.error('Error al escribir en el archivo:', error);
    }

}

module.exports = {
    readTasks,
    writeTasks,
};