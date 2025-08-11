
const taskModel = require('../models/taskModels');
const eventEmitter = require("../utils/eventEmitter");
const logEvent = require("../utils/logger");

const getTasks = (req, res) => {
    taskModel.getAllTasks((err, results) => {
        if (err) {
            return res.status(500).send("שגיאה בשליפת המשימות");
        }
       res.render('tasksList',{tasks:results});

    });
};
const showAddTaskForm = (req, res) => {
   res.render('AddTask')
};
const createTask = (req, res) => {
    const { title } = req.body; 

    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    taskModel.addTask(title, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.redirect('/tasks?message=המשימה נוספה בהצלחה');
        eventEmitter.emit("-TaskCreated", result);
    });
};

const updateTaskStatus = (req, res) => {
    const { id } = req.params;
    taskModel.completeTask(id, (err, updatedTask) => {
        console.log(id);
        if (err) return res.status(500).send('שגיאה בעדכון המשימה');
        eventEmitter.emit("-TaskStatusUpdated", updatedTask); 
    
        taskModel.getAllTasks((err, results) => {
            if (err) {
                return res.status(500).send("שגיאה בשליפת המשימות");
            }
            res.render('tasksList', { tasks: results });
        });
    });
};


const deleteTask = (req, res) => {
    const { id } = req.params;  
    taskModel.deleteTask(id, (err, deletedTask) => {
        if (err) return res.status(500).send('שגיאה במחיקת המשימה');
        eventEmitter.emit("-TaskDeleted", deletedTask); 
    
        taskModel.getAllTasks((err, results) => {
            if (err) {
                return res.status(500).send("שגיאה בשליפת המשימות");
            }
            res.render('tasksList', { tasks: results }); 
        });
    });
};

module.exports = { getTasks, showAddTaskForm, createTask, updateTaskStatus, deleteTask };
eventEmitter.on("-TaskCreated", (task) => {
    logEvent(
      `Task Created: ID=${task.id}, Title="${task.title},Status=${task.status}"`
    );
  });
  
  eventEmitter.on("-TaskStatusUpdated", (task, oldStatus) => {
    logEvent(
      `Task Updated: ID=${task.id}, Title="${task.title}", Status="${task.status}"`
    );
  });
  
  eventEmitter.on("-TaskDeleted", (task) => {
    logEvent(
      `Task Deleted: ID=${task.id}, Title="${task.title},Status="${task.status}"`
    );
  });

