import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useGoogleLogin } from '@react-oauth/google';

export default function RegisterPage(){
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const[email,setEmail] = useState(''); //React hooks- allows you to add state to functional components. useState is a hook that returns an array with two elements: the current state value and a function to update that value. In this case, email is the current state value, and setEmail is the function that can be used to update it. The initial value of email is set to an empty string ('').
    const navigate = useNavigate() //useNavigate is a hook provided by react-router-dom that allows you to programmatically navigate between different routes in your application.
    
    

    // function signup(){
        
    //     axios.post("http://localhost:3000/users/register", 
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
            onError: ()=>{
                toast.error("Google login failed")
            }
        }
    );

    async function signup(){
        if(password != confirmPassword){
            toast.error("Passwords do not match");
            return;
        }
        try{
            const response = await axios.post(import.meta.env.VITE_API_URL+'/users',
                {
                email: email,
                password: password,
                firstName: firstName,
                lastName: lastName

                }
            );
            console.log(response);
            toast.success("Sign UP successfully");
            navigate('/login');
        } catch(error){
            console.log(error);
            toast.error(error?.response?.data?.message || "Sign Up failed"); 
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
                    <h1 className="text-2xl font-semibold text-white lg:hidden p-5 mt-5">Isuri Computers</h1>
                    <div className="m-5 w-[90%] flex items-center gap-5">
                        <input value={firstName} onChange={
                            (e)=>{
                                setFirstName(e.target.value);
                            }
                        } placeholder="First Name" className="h-12.5 w-1/2 rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"/>
                        <input value={lastName} onChange={
                            (e)=>{
                                setLastName(e.target.value);
                            }
                        } placeholder="Last Name" className="h-12.5 w-1/2 rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"/>
                    </div>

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
                    <input 
                        type="password" 
                        placeholder="Confirm Password" 
                        onChange={ //React event handler-runs every time the user types, deletes, or changes the input field
                            (e) => { //event onject is created
                                setConfirmPassword(e.target.value)
                            }
                        }
                        className="m-5 h-12.5 w-[90%] rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"
                    />

                    

                    <button onClick={signup} className="m-5 p-3 w-[90%] h-12.5 rounded-lg bg-accent text-white font-bold hover:bg-secondary hover:text-accent transition">Sign Up Now</button>

                    <button onClick={googleLogin} className="m-5 h-12.5 w-[90%] rounded-lg border border-accent p-3 font-bold text-white transition hover:bg-white/10">Sign Up with Google</button>

                    <p className="w-full pr-5 text-right text-white/90">Already have an account? <Link to="/login" className="font-semibold text-accent hover:text-white">Log In</Link></p>


                </div>
                
           </div>
            

            
        

            
        </div>
    )
}