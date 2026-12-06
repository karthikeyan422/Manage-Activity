import { useState } from "react"
import Addtodoform from "./Addtodoform"
import Todolist from "./Todolist"

function Todo(){

     const [activityArr, setActivityArr] = useState([
            {
                id: 1,
                activity: "Go for walk"
    
            },
    
            {
                id: 2,
                activity: "Read a book"
    
            },
    
            {
                id: 3,
                activity: "Learn React"
            }
    
        ])

return(

    <div className="flex gap-5 flex-wrap">

        <Addtodoform activityArr={activityArr} setActivityArr={setActivityArr}/>
        <Todolist activityArr={activityArr} setActivityArr={setActivityArr}/>
    </div>
)

}

export default Todo