import { pool } from "../../config/db";


const createBooking= async (customer_id: number,vehicle_id:number,rent_start_date:Date,rent_end_date:Date)=>{
      const bookingDetails = await pool.query(`SELECT * FROM vehicles WHERE id = $1`,[vehicle_id]);

     
    const {vehicle_name,daily_rent_price,availability_status}=bookingDetails.rows[0];

     if (availability_status === "booked") {
      throw new Error("Vehicle is not available");
    }

    const startDate = new Date(rent_start_date);
    const endDate = new Date(rent_end_date);

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    const totalDays = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / millisecondsPerDay
    );

    const daily_rent_p= daily_rent_price *totalDays;

    const result= await pool.query(`INSERT INTO bookings(customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status) values ($1,$2,$3,$4,$5,$6) RETURNING customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status`,[customer_id,vehicle_id,rent_start_date,rent_end_date,daily_rent_p,"active"])

    await pool.query(`UPDATE vehicles SET availability_status=$1 WHERE id=$2`,["booked",vehicle_id]);

    return [result,vehicle_name,daily_rent_price];
}

const getBooking = async (userRole: string, userId?: string) => {
let query:string= "";
  if(userRole==="admin"){
    query = `
      SELECT
        b.id,
        b.customer_id,
        b.vehicle_id,
        b.rent_start_date,
        b.rent_end_date,
        b.total_price,
        b.status,
        json_build_object(
          'name', u.name,
          'email', u.email
        ) AS customer,
        json_build_object(
          'vehicle_name', v.vehicle_name,
          'registration_number', v.registration_number
        ) AS vehicle
      FROM bookings b
      JOIN users u ON b.customer_id = u.id
      JOIN vehicles v ON b.vehicle_id = v.id
    `;
  }else if(userRole==="customer"){
      query = `
    SELECT
      b.id,
      b.vehicle_id,
      b.rent_start_date,
      b.rent_end_date,
      b.total_price,
      b.status,
      json_build_object(
        'vehicle_name', v.vehicle_name,
        'registration_number', v.registration_number,
        'type', v.type
      ) AS vehicle
    FROM bookings b
    JOIN users u ON b.customer_id = u.id
    JOIN vehicles v ON b.vehicle_id = v.id
  `;
  }

  const values: any[] = [];

  if (userRole === "customer") {
    if (!userId) {
      throw new Error("User ID is required for customer role");
    }
    query += ` WHERE b.customer_id = $1`;
    values.push(userId);
  }

  query += ` ORDER BY b.id DESC`;

  const result = await pool.query(query, values);
  return result;
};


const updateBooking= async(status:string, bookingId:string)=>{
  let result:any;
  if(status==="cancelled"){
     result= await pool.query(`UPDATE bookings SET status=$1 WHERE id=$2 RETURNING id,customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status`,[status,bookingId]);
    
  }else if(status==="returned"){
    result= await pool.query(`UPDATE bookings SET status=$1 WHERE id=$2 RETURNING id,customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status`,[status,bookingId]);
  }

  
    
    return result;
}

export const bookingServices={
    createBooking,
    getBooking,
    updateBooking,
}