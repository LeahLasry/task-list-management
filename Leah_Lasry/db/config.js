require('dotenv').config();


const mysql = require('mysql2');

const LOCAL =  process.env.LOCAL;
const USER =  process.env.USER;
const PASSWORD =  process.env.PASSWORD;
const DATABASE =  process.env.DATABASE;
const DATABASEPORT =  process.env.DATABASEPORT;


const db = mysql.createConnection({
  host: LOCAL,
  user: USER,
  password: PASSWORD,
  database: DATABASE,
  port: DATABASEPORT
})
db.connect((err) => {
  if(err){
    console.error('Database connection failed:', err);
    process.exit(1); 
  }
  console.log("connected to DB");
})

module.exports= db;

