
import React, { useEffect, useState, useCallback } from 'react'
import { useAppContext } from '../../context/useAppContext.js'
import { assets } from '../../assets/assets'
import toast from 'react-hot-toast'

const Orders = () => {
  const { currency, axios } = useAppContext()
  const [orders, setOrders] = useState([])
  const [updatingOrderId, setUpdatingOrderId] = useState(null)

  const fetchOrders = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/order/seller')

      if (data.success) {
        setOrders(data.orders)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }, [axios])

  const updateStatus = async (orderId, status) => {
    try {
      setUpdatingOrderId(orderId)

      const { data } = await axios.patch('/api/order/status', {
        orderId,
        status
      })

      if (data.success) {
        setOrders(prevOrders =>
          prevOrders.map(order =>
            order._id === orderId
              ? { ...order, status: data.order.status }
              : order
          )
        )

        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setUpdatingOrderId(null)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const statuses = [
    'Order Placed',
    'Processing',
    'Shipped',
    'Delivered'
  ]

  return (
    <div className='no-scrollbar flex-1 h-[95vh] overflow-y-scroll'>
      <div className="md:p-10 p-4 space-y-4">
        <h2 className="text-lg font-medium">Orders List</h2>

        {orders.map((order) => (
          <div
            key={order._id}
            className="flex flex-col md:items-center md:flex-row gap-5 justify-between p-5 max-w-4xl rounded-md border border-gray-300 text-gray-800"
          >
            <div className="flex gap-5 max-w-80">
              <img
                className="w-12 h-12 object-cover"
                src={assets.box_icon}
                alt="boxIcon"
              />

              <div>
                {order.items.map((item, index) => (
                  <div key={index} className="flex flex-col">
                    <p className="font-medium">
                      {item.product.name}{' '}
                      <span className="text-emerald-500">
                        x {item.quantity}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-sm md:text-base text-black/60">
              <p className='text-black/80'>
                {order.address.firstName} {order.address.lastName}
              </p>

              <p>{order.address.street}, {order.address.city}</p>
              <p>
                {order.address.state}, {order.address.zipcode}, {order.address.country}
              </p>
              <p>{order.address.phone}</p>
            </div>

            <p className="font-medium text-lg my-auto">
              {currency}{order.amount}
            </p>

            <div className="flex flex-col text-sm">
              <p>Method: {order.paymentType}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>
              <p>Current Status: {order.status}</p>

              <label className="mt-2 font-medium">
                Update Status
              </label>

              <select
                value={order.status}
                disabled={updatingOrderId === order._id}
                onChange={(e) => updateStatus(order._id, e.target.value)}
                className="mt-1 border border-gray-300 rounded px-2 py-2 outline-none disabled:opacity-50"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders