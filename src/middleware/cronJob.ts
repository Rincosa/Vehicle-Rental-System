import cron from "node-cron";
import { pool } from "../config/db";

// runs every minute
cron.schedule("* * * * *", async () => {


  try {

    console.log("cornjob")
    
    const expiredBookings = await pool.query(
      `
      SELECT id, vehicle_id
      FROM bookings
      WHERE status = 'active'
        AND rent_end_date <= NOW()
      FOR UPDATE
      `
    );

    for (const booking of expiredBookings.rows) {
      // Mark booking as returned
      await pool.query(
        `UPDATE bookings SET status = 'returned' WHERE id = $1`,
        [booking.id]
      );

      // Update vehicle availability
      await pool.query(
        `UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,
        [booking.vehicle_id]
      );
    }

    await pool.query("COMMIT");

    if (expiredBookings.rows.length > 0) {
      console.log(
        `Auto-returned ${expiredBookings.rows.length} bookings`
      );
    }
  } catch (err) {
    console.error("Auto-return job failed:", err);
  }
});
