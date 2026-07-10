const taskModel=require("../models/task")
const createTask= async (req,res)=>{
    //This is the request body
    const body =
    {
         task_id:req.body.task_id,
        task_name:req.body.task_name
    }
        try{
            await taskModel.insertOne(body);
            res.status(200).json(
                {message:"Task created Successfully"}
            )

        }
        catch(e)
    {
       console.log(e)
       res.status(400).send("unable to insert new task!");
    }
    console.log(req.body)
    res.status(200).json(req.body)
}


const getTasks = async(req,res)=>{
     try{
            const tasks = await taskModel.find();
            res.status(200).send(tasks).json({
                message:"Task fetched successfully",
                tasks:tasks
         })

        }
        catch(e)
    {
       console.log(e)
       res.status(400).send("unable to fetch task!");
    }

}

const deleteTasks = async(req,res)=>{
    const id= +req.params.id;

    try{
        await taskModel.findOneAndDelete({task_id:id});
        res.status(200).send("Task Deleted successfully");
        }
    catch(e)
    {
        console.log(e)
        res.status(400).send("unable to delete");

    }
}

module.exports={ createTask, getTasks, deleteTasks };
