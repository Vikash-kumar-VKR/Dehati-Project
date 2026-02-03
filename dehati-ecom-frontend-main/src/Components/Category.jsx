
import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MyContext } from './Context/Context';
import api from "../api/Oxios"


const Category = () => {



    const [categories, setCategories] = useState([]);
    const { setSelectedCategory } = useContext(MyContext);


    useEffect(() => {
        const fetchCategories = async () => {
            const res = await api.get('/api/public/catalog/get-all-categories');
            if (res.data.status === 200) setCategories(res.data.responseBody);
        };
        fetchCategories();
    }, []);

    return (
        <>

            <div className='flex justify-center items-center relative mt-10 '>

                <div className=' grid md:grid-cols-4 xl:grid-cols-5   grid-cols-2 gap-5 md:gap-20 p-4 '>
                    {categories.map((item) => (
                        <Link key={item.categoryId} to='/filter'
                            onClick={() => {
                                setSelectedCategory(item);
                            }}
                        >
                            <div className="flex flex-col relative shadow-[0_4px_20px_rgba(0,0,0,18)] h-35 items-center border-2 md:h-45 md:w-45 rounded-tl-4xl rounded-br-4xl overflow-hidden  cursor-pointer hover:border-amber-700 hover:text-amber-700 hover:-translate-y-1 transition-all duration-300" >
                                <img src={item.categoryPhotoPath} alt="" className='h-full w-full' />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex items-end justify-center pb-3">
                                    <p className="text-white   font-bold tracking-wider drop-shadow-5xl text-center px-4">  {item.name} </p>
                                </div>
                            </div>
                        </Link>
                    ))
                    }



                </div>
            </div>



        </>
    )
}

export default Category