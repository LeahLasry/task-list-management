const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

const MidllewareToValid=(req, res, next)=>{
    if (!req.body.title ) {
        return res.status(400).send('פרטי ההרשמה לא מלאים. יש להזין שם משימה ותיאור המשימה.');    
    }
    next()
}

router.get('/', taskController.getTasks);

router.get('/add', taskController.showAddTaskForm);

router.post('/add',MidllewareToValid, taskController.createTask);

router.post('/:id/status', taskController.updateTaskStatus);

router.post('/:id', taskController.deleteTask);

module.exports = router;



