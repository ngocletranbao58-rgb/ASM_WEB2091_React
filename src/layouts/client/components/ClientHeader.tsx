import axios from "axios";
import { useContext } from "react";
import { countCT } from "../ClientLayout";
import { useQuery } from "@tanstack/react-query";
import type { ICategory } from "../../../interface/product";
import { Link } from "react-router-dom";

const ClientHeader = () => {
    const {cartstate} = useContext(countCT)
    const {data} = useQuery<ICategory[]>({
        queryKey:["categories"],
        queryFn: async () =>{
            const {data} = await axios.get("http://localhost:3000/categories");
            return data
        },
        staleTime: Infinity
    });
    return (
        <header className="shadow-sm">
            <div className="top-header bg-black text-white text-center">
                <div className="max-w-7xl mx-auto relative py-1">
                    <span>Sign up and get 20% off to your first order. Sign Up Now</span>
                    <button className="text-white absolute right-0 top-1">
                        <img src="/images/close.svg"/>
                    </button>
                </div>
            </div>
            <div className="bot-header">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="left flex gap-10 items-center">
                        <a href="/"><img src="/images/logo.svg"/></a>
                        <nav>
                            <ul className="flex gap-6">
                                <li><a href="#" className="!text-black font-medium hover:text-gray-600">Shop</a></li>
                                <li><a href="#" className="!text-black font-medium hover:text-gray-600">On Sale</a></li>
                                <li><a href="#" className="!text-black font-medium hover:text-gray-600">New Arrivals</a></li>
                                <li className="relative group">
                                    <a href="#" className="!text-black font-medium hover:text-gray-600">Categories</a>
                                    <ul className="absolute hidden group-hover:block bg-white shadow-md mt-2 p-4">
                                        {data?.map(item => (
                                            <li key={item.id}>
                                                <Link 
                                                    className="block px-4 py-2 hover:bg-gray-100"
                                                    to={`category/${item.id}`}
                                                >
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    <div className="right flex gap-4 items-center">
                        <form className="flex items-center relative" action="/list">
                            <button className="absolute left-3 top-1/2 -translate-y-1/2">
                                <img src="/images/search.svg"/>
                            </button>
                            <input name="keywords" className="outline-0 bg-[#F0F0F0] pl-10 w-[550px] border border-[#ccc] rounded-4xl py-2 pr-6" type="text" placeholder="Search for products..."/>
                        </form>
                        <div className="flex items-center [&_a]:py-6 gap-5">
                            <a href="/cart"><img src="/images/cart.svg"/>{cartstate.count}</a>
                            <a href="/admin"><img src="/images/user.svg"/></a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default ClientHeader