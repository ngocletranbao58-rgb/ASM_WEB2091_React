import { useState } from "react"
import type { IProduct } from "../interface/product"

function Cart() {
  const [cart, setCart] = useState<IProduct[]>(() => {
    try {
      const stored = localStorage.getItem("cart");
      if (stored) {
        const parsed = JSON.parse(stored);
        const actualData = parsed.data ? (Array.isArray(parsed.data) ? parsed.data : [parsed.data]) : parsed;
        return Array.isArray(actualData) ? actualData : [];
      }
      return [];
    } catch (error) {
      return [];
    }
  });
  function handleRemove(id: string) {
    const updatedCart = cart.filter(item => item.id != id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  }
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-[900] uppercase mb-8 tracking-tighter">
        Your Cart
      </h1>
      <div className="flex flex-col lg:flex-row gap-5">
        <div className="flex-1 border border-gray-200 rounded-[20px] p-5 space-y-6">
          {cart.map((item, index) => (
            <div key={index} className="flex gap-4 items-center">
              <div className="w-[124px] h-[124px] bg-[#F0EEED] rounded-[12px] flex items-center justify-center overflow-hidden">
                <img src={item.image} alt="Product" className="mix-blend-multiply" />
              </div>
              <div className="flex-1 flex flex-col justify-between h-[124px]">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xl leading-tight">{item.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">Size: <span className="text-gray-400">Large</span></p>
                    <p className="text-sm text-gray-500">Color: <span className="text-gray-400">White</span></p>
                  </div>
                  <button className="hover:scale-110 transition duration-200">
                    <img src="/images/Vector_two.png" alt="Delete Icon"
                      onClick={() => { handleRemove(item.id) }} className="w-5 h-5 object-contain" />
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">${item.price}</span>
                  <div className="flex items-center gap-5 bg-[#F0F0F0] px-5 py-2.5 rounded-full font-medium">
                    <button className="text-xl leading-none font-bold text-gray-600">-</button>
                    <span className="text-sm">1</span>
                    <button className="text-xl leading-none font-bold text-gray-600">+</button>
                  </div>
                </div>
              </div>
              <hr className="border-gray-100" />
            </div>
          ))}
        </div>
        <div className="w-full lg:w-[450px] border border-gray-200 rounded-[20px] p-6 h-fit">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center text-gray-500 text-lg">
              <span>Subtotal</span>
              <span className="font-bold text-black">$565</span>
            </div>
            <div className="flex justify-between items-center text-gray-500 text-lg">
              <span>Discount (-20%)</span>
              <span className="font-bold text-red-500">-$113</span>
            </div>
            <div className="flex justify-between items-center text-gray-500 text-lg">
              <span>Delivery Fee</span>
              <span className="font-bold text-black">$15</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between items-center pt-2">
              <span className="text-xl font-medium">Total</span>
              <span className="text-2xl font-bold">$467</span>
            </div>
          </div>
          <div className="flex gap-3 mb-6">
            <div className="flex-1 flex items-center gap-3 bg-[#F0F0F0] px-4 py-3 rounded-full overflow-hidden">
              <i className="fa-solid fa-tag text-gray-400 text-xl pl-1"></i>
              <input type="text" placeholder="Add promo code" className="bg-transparent border-none outline-none w-full text-gray-600" />
            </div>
            <button className="bg-black !text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition">
              Apply
            </button>
          </div>
          <button className="w-full bg-black !text-white py-4 rounded-full font-medium text-lg flex items-center justify-center gap-3 hover:bg-gray-800 transition">
            Go to Checkout -&gt;
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart