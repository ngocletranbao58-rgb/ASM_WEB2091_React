import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ProductItem from "../layouts/client/components/ProductItem";
import type { IProduct } from "../interface/product";

const Home = () => {
    const nav = useNavigate();
    const { data, isLoading } = useQuery<IProduct[]>({
        queryKey: ['product'],
        queryFn: async () => {
            const { data } = await axios.get("http://localhost:3000/products");
            return data.sort((a: any, b: any) => b.id - a.id);
        },
        staleTime: Infinity
    })
    if (isLoading) return <div>Đang tải...</div>
    if (!data) return <div>Không có dữ liệu</div>
    console.log(data);
    return (
        <div className="overflow-hidden">
            <section className="bg-[#F2F0F1]">
                <div className="max-w-7xl mx-auto px-4 
                    flex flex-col-reverse md:grid md:grid-cols-2 gap-8 items-center">
                    <div className="text-center md:text-left py-10 md:py-20">
                        <h1 className="text-4xl md:text-6xl font-black !font-extrabold leading-tight mb-4 uppercase">
                            FIND CLOTHES 
                            <span className="block">THAT MATCHES</span> 
                            YOUR STYLE
                        </h1>
                        <p className="text-gray-500 mb-8 text-sm md:text-base max-w-lg">
                            Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sence of style.
                        </p>
                        <button className="bg-black !text-white px-18 py-3 rounded-full w-full md:w-auto">
                            Shop now
                        </button>
                        <div className="flex flex-wrap justify-center md:justify-start gap-8 mt-10">
                            <div className="border-r border-gray-400 pr-8">
                                <p className="font-bold text-3xl md:text-4xl">200+</p>
                                <p className="text-gray-500 text-xs md:text-sm">International Brands</p>
                            </div>
                            <div className="border-r border-gray-400 pr-8"> 
                                <p className="font-bold text-3xl md:text-4xl">2,000+</p>
                                <p className="text-gray-500 text-xs md:text-sm">High-Quality Products</p>
                            </div>
                            <div className="pr-8">
                                <p className="font-bold text-3xl md:text-4xl">30,000+</p>
                                <p className="text-gray-500 text-xs md:text-sm">Happy Customers</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <img src="./images/Rectangle 2.jpg" className="w-full object-cover" />
                        <img src="./images/star-big.png" className="absolute top-10 right-0 w-14 md:w-24 pointer-events-none" alt="star"/>
                        <img src="./images/star-small.png" className="absolute top-1/2 left-4 w-8 md:w-14 pointer-events-none" alt="star"/>
                    </div>
                </div>
            </section>
            <div className="flex gap-20 bg-black justify-center py-10 px-25">
                <img src="./images/Group.png" className="h-10" />
                <img src="./images/zara-logo-1 1.png" className="h-10" />
                <img src="./images/gucci-logo-1 1.png" className="h-10" />
                <img src="./images/prada-logo-1 1.png" className="h-10" />
                <img src="./images/Group@2x.png" className="h-10" />
            </div>

            <ProductItem title="NEW ARRIVALS" products={data} />
            <div className="flex justify-center mb-20">
                <button onClick={() => { nav("/list") }} className="py-3 px-20 border border-gray-300 rounded-full text-sm font-medium hover:bg-black hover:!text-white transition duration-300">
                    View All
                </button>
            </div>
            <hr className="border-gray-200"/>
            <ProductItem title="TOP SELLING" products={data} />
            <div className="flex justify-center mb-20">
                <button onClick={() => { nav("/list") }} className="py-3 px-20 border border-gray-300 rounded-full text-sm font-medium hover:bg-black hover:!text-white transition duration-300">
                    View All
                </button>
            </div>
            <section className="bg-gray-100 rounded-4xl max-w-6xl mx-auto px-4 py-10">
                <h2 className="text-2xl text-5xl !font-extrabold text-center mb-6 py-8">
                    BROWSE BY DRESS STYLE
                </h2>
                <div className="px-15">
                    <div className="flex gap-4 py-2">
                        <div className="relative rounded-xl overflow-hidden">
                            <img src="./images/Frame 61.png" className="h-73" />
                        </div>
                        <div className="relative rounded-xl overflow-hidden">
                            <img src="./images/Frame 62.png" className="h-73" />
                        </div>
                    </div>
                    <div className="flex gap-4 py-2">
                        <div className="relative rounded-xl overflow-hidden">
                            <img src="./images/girl.png" className="h-73" />
                        </div>
                        <div className="relative rounded-xl overflow-hidden">
                            <img src="./images/gym.png" className="h-73" />
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl md:text-4xl !font-extrabold">
                            OUR HAPPY CUSTOMERS
                        </h2>
                        <div className="hidden md:flex gap-2">
                            <button className="!font-extrabold !text-4xl flex items-center justify-center">←</button>
                            <button className="!font-extrabold !text-4xl flex items-center justify-center">→</button>
                        </div>
                    </div>
                    <div className="flex md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible">
                        <div className="min-w-[300px] bg-white p-6 rounded-xl border border-gray-300">
                            <div className="text-yellow-400 text-sm mb-2">
                                ★★★★★
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold">Sarah M.</span>
                                <span className="w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">✓</span>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                "I'm blown away by the quality and style of the clothes I received from Shop.co.
                                From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
                            </p>
                        </div>
                        <div className="min-w-[300px] bg-white p-6 rounded-xl border border-gray-300">
                            <div className="text-yellow-400 text-sm mb-2">★★★★★</div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold">Alex K.</span>
                                <span className="w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">✓</span>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co.
                                The range of options they offer is truly remarkable."
                            </p>
                        </div>
                        <div className="min-w-[300px] bg-white p-6 rounded-xl border border-gray-300">
                            <div className="text-yellow-400 text-sm mb-2">★★★★★</div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold">James L.</span>
                                <span className="w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">✓</span>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                "As someone who's always on the lookout for unique fashion pieces,
                                I'm thrilled to have stumbled upon Shop.co."
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home