import { pool } from "../../config/db";


const vehicleCreate= async (vehicle_name:string,type:string,registration_number:string,daily_rent_price:number,availability_status:string)=>{
    const result= await pool.query(`INSERT INTO vehicles(vehicle_name,type,registration_number,daily_rent_price,availability_status) values ($1,$2,$3,$4,$5) RETURNING id,vehicle_name,type,registration_number,daily_rent_price,availability_status`,[vehicle_name,type,registration_number,daily_rent_price,availability_status])

    return result;
}

const getVehicle= async ()=>{
    const result= await pool.query(`SELECT id,vehicle_name,type,registration_number,daily_rent_price,availability_status FROM vehicles`);
    
    return result;
}

const getSingleVehicle= async(vehicleId:string)=>{
    const result= await pool.query(`SELECT id,type,vehicle_name,registration_number,daily_rent_price,availability_status FROM vehicles WHERE id = $1`,[vehicleId]);

    return result;
}

const updateVehicle= async (vehicle_name:string,type:string, daily_rent_price:number,availability_status:string, vehicleId:string)=>{
    const result= await pool.query(`UPDATE vehicles SET vehicle_name=$1, type=$2, daily_rent_price=$3, availability_status=$4 WHERE id=$5 RETURNING id,vehicle_name,type,registration_number,daily_rent_price,availability_status`,[vehicle_name,type,daily_rent_price,availability_status, vehicleId]);
    
    return result;
}

const deleteVehicle= async (vehicleId: string)=>{
    const result= await pool.query(`DELETE FROM vehicles WHERE id = $1`,[vehicleId]);

    return result;
}

export const vehicleServices={
    vehicleCreate,
    getVehicle,
    getSingleVehicle,
    updateVehicle,
    deleteVehicle,
}