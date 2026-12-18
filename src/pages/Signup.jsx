import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


function Signup(props)
 {
    const navigate = useNavigate()

    const users = props.users
    const setusers = props.setusers

     const [eusername, setEusername] = useState()
        const [epassword, setEpassword] = useState()

         function handleUsername(evt) {

        setEusername(evt.target.value)
    }

    function handlePassword(evt) {
        setEpassword(evt.target.value)

    }


    function addUser(){

        setusers([...users,{username:eusername,password:epassword}])
        navigate("/Login")
    }

    return (
        <div className="bg-black p-10 ">

            <div className="bg-white p-9 rounded-lg">

                <h1 className="text-2xl font-bold ">Hey Hi :)</h1>
                <p className="text-gray-600">Sign up here.</p>

                <div className="flex flex-col gap-2 w-52 my-4">

                    <input type="text"
                        className="border border-black rounded-md bg-transparent p-1"
                        placeholder=" userName"
                        onChange={handleUsername} />

                    <input type="text"
                        className="border border-black rounded-md bg-transparent p-1"
                        placeholder=" password"
                        onChange={handlePassword} />

                    <input type="text"
                        className="border border-black rounded-md bg-transparent p-1"
                        placeholder=" confirm password" />

                    <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 w-20" onClick={addUser}>
                        Signup
                    </button>



                </div>
                <p className="text-gray-600">Already have an account? <Link to="/Login" className="underline text-blue-500">Login</Link> </p>


            </div>


        </div>

    )
}
export default Signup