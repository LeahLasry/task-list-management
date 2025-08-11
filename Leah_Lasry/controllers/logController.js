const fs = require('fs');
const path = require('path');

const logFilePath =path.join(__dirname, "../logs/task-log.txt");

const getLogs = (req, res) => {
    fs.readFile(logFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('לא ניתן לקרוא את קובץ הלוג');
        }
        res.send(`<pre>${data}</pre>`); 
    });
};


const deleteLogs = (req, res) => {
    fs.unlink(logFilePath, (err) => {
        if (err) {
            return res.status(500).send('שגיאה במחיקת קובץ הלוג');
        }
        res.send('קובץ הלוג נמחק בהצלחה');
    });
};

module.exports = { getLogs, deleteLogs };
