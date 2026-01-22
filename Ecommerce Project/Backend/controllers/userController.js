
import dotenv from "dotenv";
import pool from "../config/db.js"; 
dotenv.config();





export async function getUsers(req, resp){
    try {
        const query = 'select * from Users';
        const rows = await pool.query(query);
        resp.status(200).json(rows);
    }
    catch (error) {
        resp.status(500).json({"message":"Error while fetching data"});
    }
}
