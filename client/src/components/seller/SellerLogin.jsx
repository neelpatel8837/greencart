import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/useAppContext.js'
import toast from 'react-hot-toast';

const SellerLogin = () => {
    const {isSeller, setIsSeller, navigate, axios} = useAppContext()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const onSubmitHandler = async(event)=> {
        try {
          event.preventDefault();
          const {data} = await axios.post('/api/seller/login', {email, password})
          if(data.success){
            setIsSeller(true)
            navigate('/seller')
          }else{
            toast.error(data.message)
          }
        } catch (error) {
          toast.error(error.message)
        }
    }

    useEffect(()=>{
        if(isSeller){
            navigate("/seller")
        }
    },[isSeller, navigate])

  return !isSeller && (
    <form onSubmit={onSubmitHandler} className='min-h-screen flex items-center justify-center text-sm text-gray-600'>

        <div className='flex flex-col gap-5 m-auto items-start p-8 py-12 min-w-80 sm:min-w-88 rounded-lg shadow-xl border border-gray-200'>
          <p className='text-2xl font-medium m-auto'><span className='text-emerald-500'>Seller</span> Login</p> 
          <div className='w-full'>
            <p>Email</p>
            <input onChange={(e)=>setEmail(e.target.value)} value={email}
            type="email" placeholder='Enter your email' className='border border-gray-700 rounded w-full p-2 mt-1 outline-emerald-500' required/>
           </div>
           <div className='w-full relative'>
            <p>Password</p>
            <input onChange={(e)=>setPassword(e.target.value)} value={password}
            type={showPassword ? "text" : "password"} placeholder='Enter your password'  className='border border-gray-700 rounded w-full p-2 mt-1 outline-emerald-500 pr-10' required/>
            <button type="button" onClick={() => setShowPassword(!showPassword)} className='absolute right-2 top-7 text-emerald-500 cursor-pointer hover:text-emerald-600'>
                {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                )}
            </button>
           </div>  
           <button className='bg-emerald-500 text-white w-full py-2 rounded-md cursor-pointer'>Login</button>
        </div>

    </form>
  )
}

export default SellerLogin
