import { Route, Routes, Link, useLocation } from "react-router-dom";
import { FaRegListAlt } from "react-icons/fa";
import { MdOutlineInventory2 } from "react-icons/md";
import { LuUsersRound } from "react-icons/lu";
import AdminProductPage from "./admin/adminProductsPage";
import AdminAddProductPage from "./admin/adminAddProductPage";
import AdminUpdateProductPage from "./admin/adminUpdateProduct";
import AdminOrdersPage from "./admin/adminOrdersPage";
import AdminUsersPage from "./admin/adminUsersPage";


export default function AdminPage(){
    const { pathname } = useLocation();
    const isOrdersActive = pathname === "/admin" || pathname === "/admin/";
    const isProductsActive = pathname.startsWith("/admin/products") || pathname === "/admin/add-product" || pathname === "/admin/update-product";
    const isUsersActive = pathname.startsWith("/admin/users");
    const navLinkClass = (isActive) => `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors duration-200 ${
        isActive ? "bg-accent text-white shadow-lg shadow-accent/20" : "text-slate-300 hover:bg-white/10 hover:text-white"
    }`;

    return(
        <div className="flex h-full w-full bg-accent">
            <aside className="flex h-full w-[300px] shrink-0 flex-col border-r border-white/10 bg-secondary px-5 py-6 text-white">
                <div className="flex items-center gap-3 px-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-sm font-black tracking-wide shadow-lg shadow-accent/20">
                        IC
                    </div>
                    <div>
                        <h1 className="text-base font-bold tracking-wide">Admin Panel</h1>
                        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">I-Computers</p>
                    </div>
                </div>

                <div className="mb-3 mt-10 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Workspace
                </div>
                <nav aria-label="Admin navigation" className="flex flex-col gap-2">
                    <Link
                        aria-current={isOrdersActive ? "page" : undefined}
                        className={navLinkClass(isOrdersActive)}
                        to="/admin/"
                    >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-lg text-lg transition-colors ${isOrdersActive ? "bg-white/15" : "bg-white/5 group-hover:bg-white/10"}`}>
                            <FaRegListAlt />
                        </span>
                        <span>Orders</span>
                    </Link>
                    <Link
                        aria-current={isProductsActive ? "page" : undefined}
                        className={navLinkClass(isProductsActive)}
                        to="/admin/products/"
                    >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-colors ${isProductsActive ? "bg-white/15" : "bg-white/5 group-hover:bg-white/10"}`}>
                            <MdOutlineInventory2 />
                        </span>
                        <span>Products</span>
                    </Link>
                    <Link
                        aria-current={isUsersActive ? "page" : undefined}
                        className={navLinkClass(isUsersActive)}
                        to="/admin/users/"
                    >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-lg text-lg transition-colors ${isUsersActive ? "bg-white/15" : "bg-white/5 group-hover:bg-white/10"}`}>
                            <LuUsersRound />
                        </span>
                        <span>Users</span>
                    </Link>
                </nav>

                <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        Store control center
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate-400">Manage your store activity from one place.</p>
                </div>
            </aside>
            
            <div className="h-full min-w-0 flex-1 border-8 border-secondary rounded-[20px] bg-secondary p-4">
                <Routes>
                    <Route path="/" element={<AdminOrdersPage/>}/>
                    <Route path="/products" element={<AdminProductPage/>}/>  
                    <Route path="/users" element={<AdminUsersPage/>}/>
                    <Route path="/add-product" element={<AdminAddProductPage/>}/>
                    <Route path="/update-product" element={<AdminUpdateProductPage/>}/>
                </Routes>
            </div>
        </div>
    )
}
