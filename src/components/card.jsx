import React from 'react'

const card = ({ product }) => {
    return (
        <div className='w-[300px] h-100 p-5 border border-gray-300 rounded-md shadow-md p-4 m-4 hover:scale-105 hover:shadow-lg transition-transform duration-200'>
            <img src={product.image ? product.image : product.images[0]} alt={product.title} className='w-full h-[150px] object-contain rounded-md mb-4' />
            <h1 className='text-2xl font-semibold mt-3'>{product.title}</h1>
            <p className='text-gray-600 text-sm my-4'>{product.description}</p>
            <p className='text-lg font-bold mt-4'>{product.currency} {product.price}</p>
        </div>
    )
}

export default card