import { pool } from "../../config/db";


const getUser= async ()=>{
       const result= await pool.query(`SELECT id,name,email,phone,role FROM users`);

       return result;
}

const updateUser= async (name:string,email:string,phone:string,role:string, userId:string, userRole:string)=>{

    let result:any;

    if(userRole==="admin"){
        console.log("admin")
        result= await pool.query(`UPDATE users SET name=$1, email=$2, phone=$3, role=$4 WHERE id=$5 RETURNING id,name,email,phone,role`,[name,email,phone,role,userId]);
    }else if(userRole==="customer"){
        console.log("customer")
        result= await pool.query(`UPDATE users SET name=$1, email=$2, phone=$3 WHERE id=$4 RETURNING id,name,email,phone,role`,[name,email,phone,userId]);
    }

    return result;
}

const deleteUser= async (userId:string)=>{
    const result= await pool.query(`DELETE FROM users WHERE id = $1`,[userId]);

    return result;
}

export const userServices={
    getUser,
    updateUser,
    deleteUser,
}