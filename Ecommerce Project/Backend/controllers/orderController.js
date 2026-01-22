import dotenv from "dotenv";
import pool from "../config/db.js"; 
dotenv.config();


// Orders

// id (PK)
// user_id (FK → Users)
// products (Array of {product_id, quantity, price})
// total_amount
// status (Pending, Shipped, Delivered, Cancelled)
// payment_status (Paid, Unpaid, Refunded)
// created_at, updated_at


// *Create Order Model (PostgreSQL)*
// - orders table:
//   - id, user_id, items (JSON), total_price, status, payment_status, created_at, updated_at
  
// ✅ *Create Order Routes (routes/orderRoutes.js)*
// - POST /api/orders → Place an order
// - GET /api/orders → Fetch user orders
// - GET /api/orders/:id → Fetch order details
// - PATCH /api/orders/:id → Update order status (Admin)

export async function placeOrder(req,resp){
    try{
        const {user_id,products,total_amount,status,payment_status}=req.body;
        const query='Insert into Orders (user_id,products,total_amount,status,payment_status) Values($1,$2,$3,$4,$5)';
        const values=[user_id,products,total_amount,status,payment_status];
        const order=await pool.query(query,values);
        return resp.status(201).json({message:"Order placed successfully"})

    }
    catch(error){
        console.log("Error ",error.message);
        return resp.status(500).json({message:error.message});

    }
}


export async function getUserOrders(req,resp){
    try{
        const {user_id}=req.body;
        const query='Select * from Orders where user_id = $1';
        const values=[user_id];
        const userData=await pool.query(query,values);
        return resp.status(200).json({"User's Orders":userData.rows});

    }
    catch(error){
        console.log("Error ",error.message);
        return resp.status(500).json({message:error.message});
    }
}

export async function updateOrder(req,resp){
    try{
        const {id,user_id,status}=req.body;
        const query ='Update Orders set status=$1 where id=$2 and user_id=$3';
        const values=[status,id,user_id];
        const order=await pool.query(query,values);
        return resp.status(200).json({message:"Order status updated successfully"})

    }
    catch(error){
        console.log("Error ",error.message);
        return resp.status(500).json({message:error.message});
    }
}