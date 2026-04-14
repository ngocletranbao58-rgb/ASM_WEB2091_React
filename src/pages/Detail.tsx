import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import type { IProduct } from "../interface/product";
import ProductItem from "../layouts/client/components/ProductItem";

function Detail() {
    const id = useParams().id;
    const[clickImage,setClickImage] = useState("");

    const {data:products,isLoading} = useQuery<IProduct[]>({
        queryKey:['products'],
        queryFn: async()=>{
            const {data} = await axios.get("http://localhost:3000/products");
            return data
        },
        staleTime: Infinity
    })
    const {data:product} = useQuery<IProduct[]>({
        queryKey:['product',id],
        queryFn: async()=>{
            const {data} = await axios.get("http://localhost:3000/products/"+id);
            return data
        },
        staleTime: Infinity
    })
    if(isLoading) return <div>Đang tải...</div>
    if(!products) return
    if(!product) return
    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 pt-6 text-sm text-gray-400">
                <div className="flex items-center gap-2 flex-wrap">
                    <a href="/" className="!text-gray-400 hover:!text-black">Home</a>
                    <span>›</span>
                    <a href="#" className="!text-gray-400 hover:!text-black">Shop</a>
                    <span>›</span>
                    <a href="#" className="!text-gray-400 hover:!text-black">Men</a>
                    <span>›</span>
                    <span className="text-black font-medium">T-shirts</span>
                </div>
            </div>
        <section className="max-w-7xl mx-auto px-4 py-10">
            <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
                <div className="flex md:flex-col gap-3">
                <img src={product.image} onClick={()=>setClickImage(product.image)} className=" rounded-2xl" />
                <img src={product.image} onClick={()=>setClickImage(product.image)} className=" rounded-2xl " />
                <img src={product.image} onClick={()=>setClickImage(product.image)} className=" rounded-2xl " />
                </div>
                <img src={clickImage?clickImage:product.image} className="w-full max-w-md rounded-xl" />
            </div>
            <div>
                <h1 className="text-2xl md:text-3xl !font-extrabold mb-2">
                    {product.name}
                </h1>
                <div className="flex items-center gap-2 text-yellow-400 mb-2">
                ★★★★☆
                <span className="text-gray-500 text-sm">{product.rating}/5</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-bold">${product.price}</span>
                <span className="line-through text-gray-400">$300</span>
                <span className="bg-red-100 text-red-500 px-2 py-1 rounded text-xs">
                    -40%
                </span>
                </div>
                <p className="text-gray-500 mb-6">
                This graphic t-shirt is perfect for any occasion. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet.
                </p>
                <div className="mb-4">
                <p className="mb-2 font-medium">Select Colors</p>
                <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-700 border-2 border-black" />
                    <div className="w-6 h-6 rounded-full bg-gray-400" />
                    <div className="w-6 h-6 rounded-full bg-blue-900" />
                </div>
                </div>
                <div className="mb-6">
                <p className="mb-2 font-medium">Choose Size</p>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-gray-100 rounded-full">Small</button>
                    <button className="px-4 py-2 bg-gray-100 rounded-full">Medium</button>
                    <button className="px-4 py-2 bg-black !text-white rounded-full">Large</button>
                    <button className="px-4 py-2 bg-gray-100 rounded-full">X-Large</button>
                </div>
                </div>
                <div className="flex gap-4 items-center">
                <div className="flex items-center rounded-full px-3 py-1 bg-gray-200">
                    <button>-</button>
                    <span className="mx-3">1</span>
                    <button> +</button>
                </div>
                <button className="bg-black !text-white px-6 py-3 rounded-full flex-1">
                    Add to Cart
                </button>
                </div>
            </div>
            </div>
        </section>
        <div className="mt-10 pt-6 border-b grid grid-cols-3">
            <button className="pb-2 !text-2xl !text-gray-500">Product Details</button>
            <button className="pb-2 !text-2xl border-b-2 border-black font-medium">
                Rating &amp; Reviews
            </button>
            <button className="pb-2 !text-2xl !text-gray-500">FAQs</button>
        </div>
        <section className="max-w-7xl mx-auto px-4 py-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <h2 className="text-xl md:text-2xl font-bold">
                    All Reviews
                    <span className="text-gray-400">(451)</span>
                </h2>
                <div className="flex gap-3 items-center">
                    <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <img src="/images/Frame_one.png" alt="" />
                    </button>
                    <button className="px-4 py-2 bg-gray-100 rounded-full text-sm">
                        Latest ⌄
                    </button>
                    <button className="px-5 py-2 bg-black !text-white rounded-full text-sm">
                        Write a Review
                    </button>
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-gray-300 rounded-xl p-6 relative">
                    <div className="absolute top-4 right-4 text-gray-400">•••</div>
                    <div className="text-yellow-400 mb-2">★★★★☆</div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Samantha D.</span>
                        <span className="w-4 h-4 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
                            ✓
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">
                        "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable."
                    </p>
                    <p className="text-xs text-gray-400">Posted on August 14, 2023</p>
                </div>
                <div className="border border-gray-300 rounded-xl p-6 relative">
                    <div className="absolute top-4 right-4 text-gray-400">•••</div>
                    <div className="text-yellow-400 mb-2">★★★★★</div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Alex M.</span>
                        <span className="w-4 h-4 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
                            ✓
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">
                        "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch."
                    </p>
                    <p className="text-xs text-gray-400">Posted on August 15, 2023</p>
                </div>
                <div className="border border-gray-300 rounded-xl p-6 relative">
                    <div className="absolute top-4 right-4 text-gray-400">•••</div>
                    <div className="text-yellow-400 mb-2">★★★★☆</div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Ethan R.</span>
                        <span className="w-4 h-4 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
                            ✓
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">
                        "This t-shirt is a must-have for anyone who appreciates good design."
                    </p>
                    <p className="text-xs text-gray-400">Posted on August 16, 2023</p>
                </div>
                <div className="border border-gray-300 rounded-xl p-6 relative">
                    <div className="absolute top-4 right-4 text-gray-400">•••</div>
                    <div className="text-yellow-400 mb-2">★★★★★</div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Olivia P.</span>
                        <span className="w-4 h-4 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
                            ✓
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">
                        "As a UI/UX enthusiast, I value simplicity and functionality."
                    </p>
                    <p className="text-xs text-gray-400">Posted on August 17, 2023</p>
                </div>
                <div className="border border-gray-300 rounded-xl p-6 relative">
                    <div className="absolute top-4 right-4 text-gray-400">•••</div>
                    <div className="text-yellow-400 mb-2">★★★★★</div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Liam K.</span>
                        <span className="w-4 h-4 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
                            ✓
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">
                        "This t-shirt is a fusion of comfort and creativity."
                    </p>
                    <p className="text-xs text-gray-400">Posted on August 18, 2023</p>
                </div>
                <div className="border border-gray-300 rounded-xl p-6 relative">
                    <div className="absolute top-4 right-4 text-gray-400">•••</div>
                    <div className="text-yellow-400 mb-2">★★★★☆</div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Ava H.</span>
                        <span className="w-4 h-4 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
                            ✓
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">
                        "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy."
                    </p>
                    <p className="text-xs text-gray-400">Posted on August 19, 2023</p>
                </div>
            </div>
        </section>
        <div className="flex justify-center mb-20">
            <button className="px-8 py-3 px-20 border border-gray-300 rounded-full text-sm font-medium hover:bg-black hover:!text-white transition duration-300">
                Load More Review
            </button>
        </div>
        <ProductItem title="YOU MIGHT ALSO LIKE" products={products}></ProductItem>
    </div>
    )
}

export default Detail