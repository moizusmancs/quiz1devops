import express from "express"
import axios from "axios";

const app = express();


app.get("/solve", async (req, res) => {
  try {
    const response = await axios.get(
      "http://13.239.16.24:8000/challenge?reg=SP23-BCS-003"
    );

    const { multiplier, numbers } = response.data;

    const sum = numbers.reduce((acc, num) => acc + num, 0);

    const result = (sum * multiplier) + 3;

    console.log({ sum, multiplier, result });

    res.json({
       "registration_number": "SP23-BCS-003", 
        "result": result   
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(4000, (req,res) => {
    console.log("started");
    
})