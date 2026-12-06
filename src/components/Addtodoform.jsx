import { useState } from "react"
function Addtodoform(props) {

    const activityArr = props.activityArr
    const setActivityArr = props.setActivityArr

    const [newactivity, setNewactivity] = useState("")

    function handleChange(evt) {

        setNewactivity(evt.target.value)
    }

    function addActivity() {

        setActivityArr([...activityArr,{id:activityArr.length+1,activity:newactivity}])

    }

    return (

        <div className="flex flex-col gap-3">

            <h1 className="font-semibold text-2xl">Manage Activities</h1>

            <div>

                <input value={newactivity} onChange={handleChange} className="border border-black bg-transparent p-1" type="text" placeholder="Next Activities?" />
                <button onClick={addActivity} className="bg-black text-white border border-black p-1">Add</button>

            </div>

        </div>

    )

}

export default Addtodoform