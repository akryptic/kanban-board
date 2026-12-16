const express = require("express");
const cors = require('cors')
const studentRouter = require("./routes/student");

const app = express();

app.use(cors())
app.use(express.json());

app.use("/student", studentRouter);
app.get("/", (req, res) => {
  res.send("Please proceed to `/student` route!");
});

app.listen(8080, () => {
  console.log(`Server is running at: http://localhost:8080`);
});
