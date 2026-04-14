import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { IProduct } from "../interface/product";

function ListProduct() {
  const nav = useNavigate()
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const keyword = searchParams.get("keywords") || "";
  const { data, isLoading } = useQuery<IProduct[]>({
    queryKey: ['products'],
    queryFn: async () => {
      const { data } = await axios.get("http://localhost:3000/products")
      return data
    },
    staleTime: Infinity
  })
  useEffect(() => {
    if (!keyword) {
      setProducts(data as IProduct[])
    } else {
      if (data) {
        const filtered = data.filter(item => item.name.toLowerCase().includes(keyword.toLowerCase()));
        setProducts(filtered as IProduct[]);
      }
    }
  }, [keyword, data]);
  if (isLoading) return <div>Đang tải...</div>
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex-8">
      <aside className="w-1/4 border border-gray-300 rounded-3xl p-6 h-fit stick top-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Filters</h2>
          <img className="fa-solid fa-sliders" src='images/Vector_three.png' />
        </div>
        <hr className="mb-6" />
        <ul className="space-y-4 text-gray-500 mb-8">
          <li className="flex justify-between items-center cursor-pointer hover:text-black">T-shirts <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
          <li className="flex justify-between items-center cursor-pointer hover:text-black">Shorts <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
          <li className="flex justify-between items-center cursor-pointer hover:text-black">Shirts <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
          <li className="flex justify-between items-center cursor-pointer hover:text-black">Hoodie <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
          <li className="flex justify-between items-center cursor-pointer hover:text-black">Jeans <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
        </ul>
        <hr className="mb-6" />
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Price</h3>
            <img className="fa-solid fa-chevron-up text-xs" src='images/Frame_two.png' />
          </div>
          <div className="relative h-1 bg-gray-200 rounded-full mb-4">
            <div className="absolute left-1/4 right-1/4 h-full bg-black"></div>
            <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-black rounded-full border-2 border-white shadow" />
            <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-black rounded-full border-2 border-white shadow" />
          </div>
          <div className="flex justify-between text-sm font-semibold">
            <span>$50</span>
            <span>$200</span>
          </div>
        </div>
        <hr className="mb-6" />
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Colors</h3>
            <img className="fa-solid fa-chevron-up text-xs" src='images/Frame_two.png' />
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500 cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-red-500 cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-yellow-400 cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-orange-500 cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-cyan-400 cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-blue-700 cursor-pointer border ring-2 ring-black flex items-center justify-center">
              <img className="fa-solid fa-check text-white text-xs" />
            </div>
            <div className="w-8 h-8 rounded-full bg-purple-600 cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-pink-500 cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-white cursor-pointer border hover:ring-2 ring-gray-300"></div>
            <div className="w-8 h-8 rounded-full bg-black cursor-pointer border hover:ring-2 ring-gray-300"></div>
          </div>
        </div>
        <hr className="mb-6" />
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Size</h3>
            <img className="fa-solid fa-chevron-up text-xs" src='images/Frame_two.png' />
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">XX-Small</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">X-Small</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">Small</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">Medium</span>
            <span className="px-4 py-2 bg-black rounded-full text-sm text-white cursor-pointer font-medium">Large</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">X-Large</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">XX-Large</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">3X-Large</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-500 cursor-pointer">4X-Large</span>
          </div>
        </div>
        <hr className="mb-6" />
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Dress Style</h3>
            <img className="fa-solid fa-chevron-up text-xs" src='images/Frame_two.png' />
          </div>
          <ul className="space-y-4 text-gray-500">
            <li className="flex justify-between items-center cursor-pointer hover:text-black">Casual <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
            <li className="flex justify-between items-center cursor-pointer hover:text-black">Formal <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
            <li className="flex justify-between items-center cursor-pointer hover:text-black">Party <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
            <li className="flex justify-between items-center cursor-pointer hover:text-black">Gym <img className="fa-solid fa-chevron-right text-xs" src='images/Vector_one.png' /></li>
          </ul>
        </div>
        <button className="w-full bg-black !text-white py-4 rounded-full font-medium hover:bg-gray-800 transition">Apply Filter</button>
      </aside>
      <div className="w-3/4">
        <div className="flex justify-between items-end mb-8">
          <h1 className="text-3xl font-bold">Casual</h1>
          <p className="text-gray-500 text-sm">Showing 1-10 of 100 Products</p>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {products.map(item => (
            <div key={item.id} className="bg-white p-3 md:p-4 rounded-xl" onClick={() => { nav('detail/' + item.id) }}>
              <img src={item.image} className="w-full h-40 md:h-48 object-cover rounded-lg mb-2" />
              <h3 className="text-sm md:text-base font-medium line-clamp-2">
                {item.name}
              </h3>
              <div>
                ⭐⭐⭐⭐⭐
                <span>4.5</span>
              </div>
              <p className="font-bold text-sm md:text-lg">
                ${item.price}
              </p>
            </div>
          ))}
        </div>
        <hr className="my-10" />
        <div className="flex justify-between items-center">
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition">
            ← Previous
          </button>
          <div className="flex gap-2">
            <span className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg font-bold cursor-pointer">1</span>
            <span className="w-10 h-10 flex items-center justify-center text-gray-400 rounded-lg font-bold cursor-pointer">2</span>
            <span className="w-10 h-10 flex items-center justify-center text-gray-400 rounded-lg font-bold cursor-pointer">3</span>
            <span className="w-10 h-10 flex items-center justify-center text-gray-400">...</span>
            <span className="w-10 h-10 flex items-center justify-center text-gray-400 rounded-lg font-bold cursor-pointer">8</span>
            <span className="w-10 h-10 flex items-center justify-center text-gray-400 rounded-lg font-bold cursor-pointer">9</span>
            <span className="w-10 h-10 flex items-center justify-center text-gray-400 rounded-lg font-bold cursor-pointer">10</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition">
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}

export default ListProduct