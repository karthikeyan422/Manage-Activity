import {useState} from "react"
import Todoitems from "./Todoitems"

function Todolist(props) {

    const activityArr = props.activityArr
    const setActivityArr = props.setActivityArr

    return (


        <div className="bg-violet-500 p-2 flex-grow rounded-md">

            <h1 className="font-semibold text-2xl">Today's Activities</h1>
            {activityArr.length === 0? <p>You haven't added any activities yet</p>:""}

          {
            
            activityArr.map(function(item,index){
   
                return <Todoitems id={item.id} activity={item.activity} index={index} activityArr={activityArr} setActivityArr={setActivityArr} />

            })

          }

        </div>

    )

}

export default Todolist