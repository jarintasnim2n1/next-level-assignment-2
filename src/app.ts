import express from "express"
import cors from "cors"
import authRoute from "./modules/auth/auth.route";
import eventRoute from "./modules/event/event.route";
import bookingRoute from "./modules/booking/booking.route";
import globalErrorHandler from "./middleware/error.middleware";
const app= express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//route
app.use("/api/v1/auth",authRoute);
app.use("/api/v1/events",eventRoute);
app.use("/api/v1/bookings",bookingRoute);

//root route
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "EventHive API is running" });
});
app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"Route not found",
        data:null
    })
})

app.use(globalErrorHandler);
export default app