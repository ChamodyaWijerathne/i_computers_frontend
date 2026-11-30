import { useEffect, useState } from "react"
import axios from "axios"
import LoadingAnimation from "../../components/loadingAnimation"
import getFormatPrice from "../../utils/price-format"
import ViewOrderInfoModel from "../../components/viewOrderInfoModel"

export default function AdminOrdersPage(){
    const [orders, setOrders] = useState([])
    const [pageNumber, setPageNumber] = useState(1)
  const [pageSize] = useState(10)
    const [totalPages, setTotalPages] = useState(0)
    const [isLoaded, setIsLoaded] = useState(false)
  const loading = !isLoaded

  const formatName = (value = "") => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()

    useEffect(
        ()=>{
            if(!isLoaded){
                const token = localStorage.getItem("token")
                axios.get(import.meta.env.VITE_API_URL + "/orders/" + pageSize + "/" + pageNumber, {
                    headers :{
                        Authorization: "Bearer " + token
                    }
                }).then(
                    (response)=>{
                        setOrders(response.data.orders)
                        setTotalPages(response.data.totalPages)
                        setIsLoaded(true)
                    }
                ).catch(
                  ()=>{
                    setOrders([])
                    setTotalPages(0)
                    setIsLoaded(true)
                  }
                )
            }
        }, [isLoaded]
    )
    return(
        
            <div className="w-full h-full flex flex-col">

      <div className="bg-gradient-to-r from-secondary via-accent to-secondary text-white px-6 h-20 flex items-center justify-between rounded-t-xl shadow-lg ">
          <h2 className="text-3xl font-bold tracking-wide drop-shadow-md">
            Orders
          </h2>
          <div className="text-sm font-semibold text-white bg-white/10 px-4 py-2 rounded-full border border-white/15 shadow-sm">
            Total: {loading ? "..." : orders.length}
          </div>
        </div>

        <div className="w-full flex-1 flex flex-col min-h-0">

        {/* Table Container */}
          <div className="overflow-auto shadow-xl flex-1 min-h-0">
          {loading? <div className="w-full h-full flex flex-col  justify-center items-center">
            <LoadingAnimation/>
            <h1 className=" text-xl mt-5 font-semibold text-slate-200">Loading Orders...</h1>
          </div>
          :<table className="w-full bg-secondary min-w-[1100px] relative table-fixed ">

          <thead>
            <tr className="bg-secondary border-b-2 border-accent/50 sticky top-0 z-10">
              <th className="sticky top-0 z-10 px-5 py-3 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[10%]">
                Order ID
              </th>
              <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[15%]">
                Customer
              </th>
              <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[15%]">
                Email
              </th>
              <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[8%]">
                Date
              </th>
              <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[10%] align-middle">
                Total
              </th>
              
              <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[9%]">
                Status
              </th>
              <th className="sticky top-0 z-10 px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider bg-secondary w-[8%]">
                Actions
              </th>
              
            </tr>
          </thead>

          <tbody className="divide-y divide-white/10">
            {orders.map((order, index) => {
              return (
                <tr
                  key={order.orderId}
                  className="odd:bg-white/5 hover:bg-white/10 transition-colors duration-200"
                >
                  <td className="px-6 py-4">
                    <span className=" text-[11px] font-mono font-medium text-cyan-100 bg-accent/20 px-3 py-1 rounded-full break-words">
                      {order.orderId}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[13px] font-semibold text-slate-100 break-words">
                      {`${formatName(order.firstName)} ${formatName(order.lastName)}`.trim()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[13px] text-slate-200 break-words">
                      {order.email}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[13px] font-medium text-slate-200  break-words">
                      {new Date(order.date).toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[13px] text-slate-200 break-words">
                      {getFormatPrice(order.total)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[13px] text-slate-200 break-words">
                      {order.status}
                    </span>
                    </td>
                    <td className = "px-6 py-4">
                    <ViewOrderInfoModel order={order}/>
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