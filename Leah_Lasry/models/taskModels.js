const db = require('../db/config');
const fs = require("fs");
const Path = require("path");

const getAllTasks = (callback) => {
    const query = 'SELECT * FROM tasks';
    db.query(query, callback);
};

const addTask = (title, callback) => {
    const query = 'INSERT INTO tasks (title, status) VALUES (?, false)';
    db.query(query, [title], (err, result) => {
        if (err) {
            return callback(err, null);
        }

        const insertedId = result.insertId; 

        const sqlSelect = "SELECT * FROM tasks WHERE id = ?";
        db.query(sqlSelect, [insertedId], (err, rows) => {
            if (err) {
                return callback(err, null);
            }

            if (rows.length === 0) {
                return callback(new Error("המשימה לא נמצאה"), null);
            }

            callback(null, rows[0]);
        });
    });
};

const completeTask = (id, callback) => {
    console.log("מנסה לעדכן משימה עם ID:", id);
    const query = 'UPDATE tasks SET status = 1 WHERE id = ?';
    
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error("שגיאה בעדכון המשימה:", err);
            return callback(err, null);
        }

        console.log("שורות שעודכנו:", result.affectedRows);

        if (result.affectedRows === 0) {
            return callback(new Error("המשימה לא נמצאה"), null);
        }

        const querySelect = "SELECT * FROM tasks WHERE id = ?";
        db.query(querySelect, [id], (err, results) => {
            if (err) {
                console.error("שגיאה בשליפת המשימה לאחר עדכון:", err);
                return callback(err, null);
            }

            if (results.length === 0) {
                return callback(new Error("המשימה לא נמצאה לאחר עדכון"), null);
            }

            console.log("המשימה לאחר עדכון:", results[0]);
            callback(null, results[0]);
        });
    });
};



const deleteTask = (id, callback) => {
    console.log("מנסה למחוק משימה עם ID:", id);
    const selectQuery = "SELECT * FROM tasks WHERE id = ?";
    
    db.query(selectQuery, [id], (err, results) => {
        if (err) {
            console.error("שגיאה בשליפת המשימה לפני מחיקה:", err);
            return callback(err, null);
        }

        if (results.length === 0) {
            console.log("המשימה לא נמצאה, לא ניתן למחוק.");
            return callback(new Error("המשימה לא נמצאה"), null);
        }

        const deletedTask = results[0];

        const deleteQuery = "DELETE FROM tasks WHERE id = ?";
        db.query(deleteQuery, [id], (err, result) => {
            if (err) {
                console.error("שגיאה במחיקת המשימה:", err);
                return callback(err, null);
            }

            console.log("שורות שנמחקו:", result.affectedRows);

            if (result.affectedRows === 0) {
                return callback(new Error("המשימה לא נמחקה"), null);
            }

            console.log("משימה נמחקה בהצלחה:", deletedTask);
            callback(null, deletedTask);
        });
    });
};

module.exports = {
    getAllTasks,
    addTask,
    completeTask,
    deleteTask
};