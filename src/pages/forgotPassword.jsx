import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [otpsend, setOTPSend] = useState(false);
    const [otp, setOTP] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();

    const apiBaseUrl = import.meta.env.VITE_API_URL;

    async function sendOTP(){
        if (!apiBaseUrl) {
            toast.error('API URL is not configured.');
            return;
        }

        setOTPSend(true);
        try{
            await axios.post(apiBaseUrl + '/users/send-otp', { email: email })
            toast.success('OTP sent successfully.');
        }catch(err){
            toast.error(err?.response?.data?.message || 'Failed to send OTP. Please try again.');
            setOTPSend(false);
        }
    }

    async function resetPassword(){
        if(newPassword !== confirmPassword){
            toast.error("Passwords do not match");
            return;
        }
        try{
            await axios.post(apiBaseUrl + '/users/verify-otp', {
                email: email,
                otp: otp,
                newPassword: newPassword
            });
            toast.success('Password reset successfully.');
            navigate('/login');

        }catch(err){
            toast.error(err?.response?.data?.message || 'Failed to reset password. Please try again.');
            
        }
    }

    return (
        <div className="relative isolate flex h-full w-full bg-[url('/background.jpg')] bg-cover bg-no-repeat bg-center">
            <div className="absolute inset-0 bg-secondary/55" />
            <div className="relative z-10 hidden h-full w-1/2 flex-col items-center justify-center lg:flex">
                <img src="/logo.png" alt="Logo" className="w-75 h-75 object-cover" />
                <h1 className="text-4xl font-bold mt-5 text-white">Isuri Computers</h1>
                <p className="mt-2 w-80 text-center text-white/90">
                    Enter your account email and we will send you a OTP.
                </p>
            </div>

            <div className="relative z-10 flex h-full w-full items-center justify-center lg:w-[50%]">
                {otpsend ? (
                    <div className="m-2 flex h-150 w-112.5 flex-col justify-center rounded-lg bg-secondary/80 p-4 text-white shadow-2xl backdrop-blur-md">
                        <img src="/logo.png" alt="Logo" className="w-20 h-20 object-cover mx-auto mb-5 lg:hidden" />
                        <h1 className="text-2xl font-semibold text-white text-center lg:hidden">Forgot Password</h1>
                        <p className="mt-3 px-5 text-center text-white/90">
                            OTP has been sent to your email.
                        </p>
                    </div>
                ) : (
                    <div className="m-2 flex h-150 w-112.5 flex-col justify-center rounded-lg bg-secondary/80 p-4 text-white shadow-2xl backdrop-blur-md">
                        <img src="/logo.png" alt="Logo" className="w-20 h-20 object-cover mx-auto mb-5 lg:hidden" />
                        <h1 className="text-2xl font-semibold text-white text-center lg:hidden">Forgot Password</h1>
                        <p className="mt-3 px-5 text-center text-white/90">
                            Provide the email associated with your account.
                        </p>

                    <input
                        type="email"
                        value={email}
                        placeholder="Email"
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }}
                        className="m-5 h-12.5 w-[90%] rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"
                    />

                    <button
                        onClick={sendOTP}
                        className="m-5 p-3 w-[90%] h-12.5 rounded-lg bg-accent text-white font-bold hover:bg-secondary hover:text-accent transition"
                    >
                        Send OTP
                    </button>

                    <p className="w-full pr-5 text-right text-white/90">
                        Remember your password? <Link to="/login" className="font-semibold text-accent hover:text-white">Back to Login</Link>
                    </p>
                    </div>
                )}
                {
                    otpsend && (
                        <div className="m-2 flex h-150 w-112.5 flex-col justify-center rounded-lg bg-secondary/80 p-4 text-white shadow-2xl backdrop-blur-md">
                            <input
                                type="text"
                                value={otp}
                                placeholder="OTP"
                                onChange={(e) => {
                                    setOTP(e.target.value);
                                }}
                                className="m-5 h-12.5 w-[90%] rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"
                            />  
                            <input
                                type="password"
                                value={newPassword}
                                placeholder="New Password"
                                onChange={(e) => {
                                    setNewPassword(e.target.value);
                                }}
                                className="m-5 h-12.5 w-[90%] rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"
                            />
                            <input
                                type="password"
                                value={confirmPassword}
                                placeholder="Confirm Password"
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                }}
                                className="m-5 h-12.5 w-[90%] rounded-lg border-2 border-secondary bg-[#F1F8FC] p-3 text-secondary caret-secondary outline-none placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/30"
                            />
                            <button
                                onClick={resetPassword}
                                className="m-5 p-3 w-[90%] h-12.5 rounded-lg bg-accent text-white font-bold hover:bg-secondary hover:text-accent transition" 
                            >Reset Password
                            </button>   
                            

                        </div>

                    )

                }
                

                
            </div>
        </div>
    );
    
}
