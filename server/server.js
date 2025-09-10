import express from "express";
import dotenv from "dotenv";
import ConnectDb from "./DB/db.js";
import cors from "cors";
import bodyParser from "body-parser";
import LoginRouter from "./Routes/RegisterRoute.js";
import Requests from "./Routes/Requests.js";
import departmentRoutes from "./Routes/departmentLabCreationRoutes.js";
import labcontent from "./Routes/departmentLabFetchRoutes.js";
import ApprovalRequest from "./Routes/ApprovalEquipment.js";
import BudgetRoutes from "./Routes/BudgetAnalysis.js";
import Notification from "./Routes/NotificationRouter.js";
import Staff from "./Routes/StaffRouter.js";
import RequisitionRouter from './Routes/RequisationRouter.js';


const app = express();
const PORT = 5000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

dotenv.config();

const corsOption = {
  origin: "http://localhost:3000",
  methods: "GET, POST, DELETE, PATCH, PUT",
  optionsSuccessStatus: 200,
  credentials: true, 
};

app.use(cors(corsOption));


app.get("/", (req, res) => {
  res.send("Hello, MongoDB Atlas!");
});

app.use(LoginRouter);
app.use(Requests);
app.use(departmentRoutes);
app.use(labcontent);
app.use(ApprovalRequest);
app.use(BudgetRoutes);
app.use(Notification);
app.use(Staff);
app.use(RequisitionRouter);

ConnectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
