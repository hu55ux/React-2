import React, { useEffect } from 'react'
import Card from './components/card'
import { useState } from 'react'

const App = () => {
    const [loading, setloading] = useState(false)
    const [productsData, setProductsData] = useState([])
    const [searchValue, setSearchValue] = useState('')

    const getProducts = async () => {
        setloading(true);
        try {
            const url =
                searchValue.length >= 3
                    ? `https://ilkinibadov.com/api/v1/search?searchterm=${searchValue}`
                    : 'https://ilkinibadov.com/api/v1/products';
            const response = await fetch(url)
            console.log(response)
            if (response.ok) {
                const data = await response.json();
                console.log(data);
                setProductsData(searchValue.length >= 3 ? data.content : data.products);
            }
        }
        catch (error) {
            console.error("Error fetching products:", error);
        }
        finally {
            setloading(false);
        }
    };

    useEffect(() => {
        getProducts();
    }, [searchValue]);




    return (
        <>
            <div className='w-full flex justify-center py-5'>
                <input value={searchValue} className='w-60 p-2 border border-cyan-300' type="text" placeholder='Enter what you need to search' onChange={(e) => {
                    setSearchValue(e.target.value);
                }} />
            </div>
            <div className='w-full h-screen grid grid-cols-4 gap-5'>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    productsData?.map(product => (
                        <Card key={product.id} product={product} />
                    ))
                )}
            </div>
        </>

    )
}

export default App