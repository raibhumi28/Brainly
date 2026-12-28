
import { useRef } from "react"
import { Input } from "../components/Input"
import { Button } from "../components/button"
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function Signup() {
    const UsernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();


    async function signup(){
        const username = UsernameRef.current?.value;
        const password = passwordRef.current?.value;
       await axios.post(BACKEND_URL + "/api/v1/signup",{
             
                username,
                password
            
        })
        navigate("/signin");
        alert("You have signed up!")

    }

    return <div className="h-screen w-screen bg-gray-200 flex
    justify-center items-center">
        <div className="bg-white rounded min-w-48 p-8 rounded-xl">
            <Input reference={UsernameRef} placeholder="Username" />
            <Input reference={passwordRef} placeholder="Password" />

            <div className="flex justify-center pt-4">
              <Button onClick={signup} loading={false} variant="primary" text ="Signup" fullWidth={true} />
            </div>   

        </div>

    </div>
}