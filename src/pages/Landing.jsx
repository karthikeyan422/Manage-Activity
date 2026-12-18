import Header from "../components/Header";
import Card from "../components/Card";
import Todo from "../components/Todo";
import { useLocation } from "react-router-dom"

function Landing() {

    const data = useLocation()

    return (<div className="bg-black p-10">

        <div className="bg-white p-9 border rounded-md ">
            {/* Header */}
            <Header name={data.state.username}/>
            {/* Card */}
            <div className="flex justify-between gap-5 mx-5 my-5 flex-wrap">
                <Card bgcolor={"#FCA201"} title={"23"} subtitle={"Chennai"} />
                <Card bgcolor={"#375BEB"} title={"20 December"} subtitle={"15:03:24"} />
                <Card bgcolor={"#10B981"} title={"Built Using"} subtitle={"React"} />

            </div>
            {/* Todo container */}
            <Todo />
        </div>

    </div>
    )
}

export default Landing