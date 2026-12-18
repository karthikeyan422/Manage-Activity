import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Landing from './pages/Landing';

function App(){

const [users, setusers] = useState(

    [
        {
            username: "norv",
            password: "0323"
        }
    ]

)


    return (

        <div>

            <BrowserRouter>
                <Routes>
                    <Route path='/' element={<Signup users = {users} setusers = {setusers} />} ></Route>
                    <Route path='/Login' element={<Login users = {users} setusers = {setusers} />} ></Route>
                    <Route path='/Landing' element={<Landing />}></Route>
                </Routes>
            </BrowserRouter>

        </div>
    )


}

export default App
