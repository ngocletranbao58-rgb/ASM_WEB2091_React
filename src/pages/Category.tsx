import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom"
import type { ICategory, IProduct } from "../interface/product";
import axios from "axios";

function Category() {
    const id = useParams().id;
    const nav = useNavigate();
    const {data:category} = useQuery<ICategory[]>({
        queryKey:['category',id],
        queryFn: async()=>{
            const{data} = await axios.get("http://localhost:3000/categories/"+id);
            return data
        },
        staleTime: Infinity
    })
    const {data,isLoading} = useQuery<IProduct[]>({
        queryKey:['product'],
        queryFn: async()=>{
            const {data} = await axios.get("http://localhost:3000/products");
            console.log(data);
            return data
        },staleTime: Infinity
    })
    if(isLoading) return <div>Đang tải...</div>
    return (
        <div>
            <h1>Sản phẩm của danh mục: {category&&category.name}</h1>
            <div className="grid grid-cols-4 gap-6 px-30">
                {data&&data.map(item=>{
                    if(category&&category.name==item.category){
                        return (
                            <div key={item.id} className="bg-white p-3 md:p-4 rounded-xl" onClick={() => {nav('/detail/'+item.id)}}>
                                <img src={item.image} className="w-full h-50 md:h-48 object-cover rounded-lg mb-2"/>
                                <h3 className="text-sm md-text-base font-medium line-clamp-2">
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
                        )
                    }
                })}
            </div>
        </div>
    )
}

export default Category