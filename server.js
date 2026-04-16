import express from "express"
import cors from "cors";

//express app
const app = express()

//CORS middlewear
app.use(cors());

//get endpoint
app.get('/api/classify', async (req, res) =>{
        
    let result = null
    const name = req.query.name;

    if(name === undefined){
        return res.status(400).json({
            status: "error",
            message: "Missing name parameter"
        });
    }
    else if(typeof name !== 'string'){
        return res.status(422).json({
            status: "error",
            message: "Name must be a non-empty string"
        });
    }
    else if(name.trim() === ""){
        return res.status(422).json({
            status: "error",
            message: "Name must be a non-empty string"
        });
    }

    try{
        const response = await fetch(`https://api.genderize.io/?name=${name}`);
        const data = await response.json();
        const processed_at = new Date().toISOString();

        if(data.gender == null || data.count == 0){
            console.log("No prediction available for the provided name"); 
            return res.status(422).json({
            "status" : "error",
            "message" : "No prediction available for the provided name"
            }) 
        }

        const is_confident = data.probability>= 0.7 && data.count >= 100;

        
        return res.json({
            "status" : "success",
            result : {
                name : name,
                probability: data.probability,
                gender: data.gender,
                sample_size: data.count,
                is_confident: is_confident,
                processed_at: new Date().toISOString()
            }
        })
    }

    catch(error){
        console.log(error.name);    
        console.log(error.message); 
        
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
})  



//listen for requests
app.listen(4000, () => {
    console.log('listening on port 4000')
})
