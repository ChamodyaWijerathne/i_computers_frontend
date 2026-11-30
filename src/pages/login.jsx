import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useGoogleLogin } from '@react-oauth/google';

export default function LoginPage(){
    const[email,setEmail] = useState(''); //React hooks- allows you to add state to functional components. useState is a hook that returns an array with two elements: the current state value and a function to update that value. In this case, email is the current state value, and setEmail is the function that can be used to update it. The initial value of email is set to an empty string ('').
    const[password,setPassword] = useState('');
    const navigate = useNavigate() //useNavigate is a hook provided by react-router-dom that allows you to programmatically navigate between different routes in your application.
    const googleLogin = useGoogleLogin(
        {
            onSuccess: (response)=>{
                axios.post(import.meta.env.VITE_API_URL+'/users/google-login', {
                    token: response.access_token
                }).then(
                    (res) => {
                        toast.success("Login successful");
                        localStorage.setItem("token", res.data.token)
                        if(res.data.role == "admin"){
                            navigate('/admin/');
                        }
                        else{
                            navigate('/');
                        }
                    }
                ).catch(
                    (error) => {
                        
                        toast.error(error?.response?.data?.message || "Google login failed");
                    }
                )
            },
            onError: (error)=>{
                toast.error("Google login failed")
            }
        }
    );
    

    // function login(){
        
    //     axios.post("http://localhost:3000/users/login", 
    //         {
    //         email: email,
    //         password: password
    //         }
    //     ).then(
    //         (res) => {
    //             console.log(res);
    //         }
    //     ).catch(
    //         (error) => {
    //             console.log(error);
    //         }
    //     )
    // }

    async function login(){
       
        try{
            const response = await axios.post(import.meta.env.VITE_API_URL+'/users/login',
                {
                email: email,
                password: password
                }
            );
            console.log(response);
            toast.success("Login successful");
            localStorage.setItem("token", response.data.token) //localStorage is a web storage API that allows you to store key-value pairs in the browser. In this case, we are storing the token received from the server after a successful login. The token can be used for authentication in subsequent requests to protected routes or APIs. 
            

            if(response.data.role == "admin"){
                //window.location.href="/admin/"
                navigate('/admin/');
            }else{
                navigate('/');

            }
        } catch(error){
            console.log(error);
            toast.error(error?.response?.data?.message || "Login failed"); 
            }
        }

    return(
        <div className="relative isolate flex h-full w-full bg-[url('/background.jpg')] bg-cover bg-no-repeat bg-center">
           <div className="absolute inset-0 bg-secondary/55" />
           
           <div className="relative z-10 hidden h-full w-1/2 flex-col items-center justify-center lg:flex">
                <img src="/logo.png" alt="Logo" className="w-75 h-75 object-cover"/>
                {/* // w-75 h-75 can be used as w-[300px] h-[300px] */}
                <h1 className="text-4xl font-bold mt-5 text-white">Welcome back!</h1>
           </div>

           <div className="relative z-10 flex h-full w-full items-center justify-center lg:w-[50%]">

                <div className="m-2 flex h-150 w-112.5 flex-col justify-center rounded-lg bg-secondary/80 p-4 text-white shadow-2xl backdrop-blur-md">
                    <img src="/logo.png" alt="Logo" className="w-20 h-20 object-cover mx-auto mb-5 lg:hidden"/>
                    <h1 className="text-2xl font-semibold text-white lg:hidden pl-35">Isuri Computers</h1>
                    <input 
                        type="email" 
                        placeholder="Email"
                        onChange={
                            (e)=>{
                                setEmail(e.target.value);
                                
                            }
                        } 
                        className="m-5 h-12.5 w-[90%] rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"
                    />

                    <input 
                        type="password" 
                        placeholder="Password" 
                        onChange={ //React event handler-runs every time the user types, deletes, or changes the input field
                            (e) => { //event onject is created
                                setPassword(e.target.value)
                            }
                        }
                        className="m-5 h-12.5 w-[90%] rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"
                    />

                    <p className="w-full pr-5 text-right text-white/90">Forgot Password? <Link to="/forgot-password" className="font-semibold text-accent hover:text-white">Reset</Link></p>

                    <button onClick={login} className="m-5 p-3 w-[90%] h-12.5 rounded-lg bg-accent text-white font-bold hover:bg-secondary hover:text-accent transition">Login</button>

                    <button onClick={googleLogin} className="m-5 h-12.5 w-[90%] rounded-lg border border-accent p-3 font-bold text-white transition hover:bg-white/10">Login with Google</button>

                    <p className="w-full pr-5 text-right text-white/90">Don't have an account? <Link to="/register" className="font-semibold text-accent hover:text-white">Sign Up</Link></p>


                </div>
                
           </div>
            

            
        

            
        </div>
    )
}