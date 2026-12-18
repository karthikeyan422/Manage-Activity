import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"


function Login(props) {
    const navigate = useNavigate()

    const [eusername, setEusername] = useState()
    const [epassword, setEpassword] = useState()
    const [ruser, setRuser] = useState(true)

    const users = props.users

    var userfound = false


    function checkUser(){

        users.forEach(function(item){

            if (item.username === eusername && item.password === epassword) {

            console.log("Login Sucessfull")
            navigate("/Landing",{state:{username:eusername}})
            userfound = true
            
        }

        })

        if(userfound === false){

            console.log("Login Failed")
            setRuser(false)
        }
    }




    function handleUsername(evt) {

        setEusername(evt.target.value)
    }

    function handlePassword(evt) {

        setEpassword(evt.target.value)

    }

    return (


        <div className="bg-black p-10 ">

            <div className="bg-white p-9 rounded-lg">

                <h1 className="text-2xl font-bold ">Hey Hi :)</h1>
                {ruser ? <p className="text-gray-600">I help you manage your activites after you login :)</p> : <p className="text-red-600">Please Sign up Before you Login :(</p>}


                <div className="flex flex-col gap-2 w-52 my-4">

                    <input type="text"
                        className="border border-black rounded-md bg-transparent p-1"
                        placeholder=" userName"
                        onChange={handleUsername} />

                    <input type="text"
                        className="border border-black rounded-md bg-transparent p-1"
                        placeholder=" password"
                        onChange={handlePassword} />

                    <button className="bg-green-400 text-white py-2 px-4 rounded-md hover:bg-green-600 w-20" onClick={checkUser}>
                        Login
                    </button>

                </div>
                <p className="text-gray-600">Don't have an account? <Link to="/Signup" className="underline text-blue-500">Signup</Link> </p>



            </div>


        </div>
    )

}

export default Login