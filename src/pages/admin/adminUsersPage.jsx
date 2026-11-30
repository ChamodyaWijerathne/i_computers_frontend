import { useEffect, useState } from "react"
import axios from "axios"
import LoadingAnimation from "../../components/loadingAnimation"
import { toast } from "react-hot-toast";

export default function AdminUsersPage() {
    const [users, setUsers] = useState([])
    const [pageNumber, setPageNumber] = useState(1)
    const [pageSize] = useState(10)
    const [totalPages, setTotalPages] = useState(0)
    const [isLoaded, setIsLoaded] = useState(false)
    const loading = !isLoaded

    function getCurrentUserEmail() {
        const token = localStorage.getItem("token")
        if (!token) {
            return null
        }

        try {
            const base64Url = token.split(".")[1]
            const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
            const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=")
            const payload = JSON.parse(atob(padded))
            return payload?.email?.toLowerCase?.() ?? null
        } catch {
            return null
        }
    }

    useEffect(
        () => {
            if (!isLoaded) {
                const token = localStorage.getItem("token")
                axios.get(import.meta.env.VITE_API_URL + "/users/all/" + pageSize + "/" + pageNumber, {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }).then(
                    (response) => {
                        setUsers(response.data.users)
                        setTotalPages(response.data.totalPages)
                        setIsLoaded(true)
                    }
                ).catch(
                    () => {
                        setUsers([])
                        setTotalPages(0)
                        setIsLoaded(true)
                    }
                )
            }
        }, [isLoaded]
    )

    const currentUserEmail = getCurrentUserEmail()

    return (

        <div className="w-full h-full flex flex-col">

            <div className="bg-linear-to-r from-secondary via-accent to-secondary text-white px-6 h-20 flex items-center justify-between rounded-t-xl shadow-lg ">
                <h2 className="text-3xl font-bold tracking-wide drop-shadow-md">
                    Users
                </h2>
                <div className="text-sm font-semibold text-white bg-white/10 px-4 py-2 rounded-full border border-white/15 shadow-sm">
                    Total: {loading ? "..." : users.length}
                </div>
            </div>

            <div className="w-full flex-1 flex flex-col min-h-0">

                {/* Table Container */}
                <div className="overflow-auto shadow-xl flex-1 min-h-0">
                    {loading ? <div className="w-full h-full flex flex-col  justify-center items-center">
                        <LoadingAnimation />
                        <h1 className=" text-xl mt-5 font-semibold text-slate-200">Loading Users...</h1>
                    </div>
                        : <table className="w-full bg-secondary min-w-275 relative table-fixed ">

                            <thead>
                                <tr className="bg-secondary border-b-2 border-accent/50 sticky top-0 z-10">
                                    <th className="sticky top-0 z-10 px-5 py-3 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[7%]">
                                        Profile Image
                                    </th>
                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[20%]">
                                        Email
                                    </th>
                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[10%]">
                                        First Name
                                    </th>
                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[10%]">
                                        Last Name
                                    </th>
                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[6%] align-middle">
                                        Role
                                    </th>

                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[9%]">
                                        Email Verification
                                    </th>
                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[7%]">
                                        Account Status
                                    </th>
                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[8%]">
                                        Block/ Unblock
                                    </th>
                                    <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[10%]">
                                        Change into
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-white/10">
                                {users.map((user) => {
                                    const isSelf = Boolean(currentUserEmail && currentUserEmail === user.email?.toLowerCase())

                                    return (
                                        <tr
                                            key={user.userId}
                                            className="odd:bg-white/5 hover:bg-white/10 transition-colors duration-200"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                <img referrerPolicy="no-reference" src={user.image} alt="User Image" className="w-10 h-10 rounded-full object-cover" />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {user.email}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {user.firstName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {user.lastName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {user.role}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {user.isEmailVerified ? "Verified" : "Not Verified"}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {user.isBlocked ? "Blocked" : "Active"}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {/*block user button*/}
                                                <button
                                                    className={`px-4 py-2 rounded transition-colors duration-200 w-full items-center justify-center flex ${isSelf
                                                        ? "bg-slate-700 text-slate-400 cursor-not-allowed opacity-60"
                                                        : user.isBlocked
                                                            ? "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                                                            : "bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                                                        }`}
                                                    disabled={isSelf}
                                                    onClick={() => {
                                                        const currentUserEmail = getCurrentUserEmail()
                                                        if (currentUserEmail && currentUserEmail === user.email?.toLowerCase()) {
                                                            toast.error("You cannot block your own account")
                                                            return
                                                        }

                                                        axios.post(import.meta.env.VITE_API_URL + "/users/toggle-block", {
                                                            email: user.email
                                                        }, {
                                                            headers: {
                                                                "Authorization": "Bearer " + localStorage.getItem("token")
                                                            }
                                                        }).then(
                                                            (res) =>{
                                                                setIsLoaded(false)
                                                                toast.success(res.data.message)
                                                            }  
                                                        ).catch(
                                                            (error) => {
                                                                toast.error(error?.response?.data?.message || "Failed to update account status")
                                                            }
                                                        )
                                                    }}
                                                >
                                                    {user.isBlocked ? "Unblock" : "Block"}
                                                </button>

                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-slate-100">
                                                {/*make admin or customer button*/}
                                                <button
                                                    className={`px-4 py-2 rounded transition-colors duration-200 w-full items-center justify-center flex ${isSelf
                                                        ? "bg-slate-700 text-slate-400 cursor-not-allowed opacity-60"
                                                        : user.role === "admin"
                                                            ? "bg-sky-500/15 text-sky-300 hover:bg-sky-500/25"
                                                            : "bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                                                        }`}
                                                    disabled={isSelf}
                                                 onClick={() => {
                                                        const currentUserEmail = getCurrentUserEmail()
                                                        if (currentUserEmail && currentUserEmail === user.email?.toLowerCase()) {
                                                            toast.error("You cannot change your own role")
                                                            return
                                                        }

                                                        axios.post(import.meta.env.VITE_API_URL + "/users/toggle-role", {
                                                            email: user.email
                                                        }, {
                                                            headers: {
                                                                "Authorization": "Bearer " + localStorage.getItem("token")
                                                            }
                                                        }).then(
                                                            (res) =>{
                                                                setIsLoaded(false)
                                                                toast.success(res.data.message)
                                                            }  
                                                        ).catch(
                                                            (error) => {
                                                                toast.error(error?.response?.data?.message || "Failed to update user role")
                                                            }
                                                        )
                                                    }}>
                                                    {user.role === "admin" ? " Customer" : " Admin"}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>}
                </div>

                <div className="sticky bottom-0 z-20 flex items-center justify-center gap-4 py-4 bg-secondary/95 border-t border-white/10">
                    <button
                        className="px-4 py-2 rounded bg-accent text-white hover:bg-sky-500 disabled:opacity-50"
                        disabled={pageNumber <= 1}
                        onClick={() => {
                            setPageNumber((prev) => prev - 1)
                            setIsLoaded(false)
                        }}
                    >
                        Previous
                    </button>

                    <span className="text-sm font-semibold text-slate-200">
                        Page {pageNumber} / {totalPages || 1}
                    </span>

                    <button
                        className="px-4 py-2 rounded bg-accent text-white hover:bg-sky-500 disabled:opacity-50"
                        disabled={pageNumber >= totalPages || totalPages === 0}
                        onClick={() => {
                            setPageNumber((prev) => prev + 1)
                            setIsLoaded(false)
                        }}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>

    )
}