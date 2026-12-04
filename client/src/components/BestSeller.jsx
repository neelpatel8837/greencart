import React from 'react'
import { useAppContext } from '../context/useAppContext.js'
import ProductCard from './ProductCard'

const BestSeller = () => {
    const {products} = useAppContext()

    
  return (

   <div className='mt-16'>
    <p className='text-2xl md:text-3xl font-medium'>Best Seller</p>
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1 md:gap-6 lg:gap-cols-5 mt-6'>
        {products.filter((product)=>product.inStock).slice(0,5).map((product, index)=>(
           <ProductCard key={index} product={product}/>
        ))  }
       
    </div>
   </div>
  )
}

export default BestSeller
