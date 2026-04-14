import { useContext } from "react";
import type { IProduct } from "../../../interface/product"
import { useNavigate } from "react-router-dom";
import { countCT } from '../ClientLayout';
import { Button, message } from "antd";

type Item = {
    title: string,
    products: IProduct[]
};
function ProductItem({title,products}:Item){
    const {cartstate,dispath} = useContext(countCT);
    const nav = useNavigate();
    function AddCart(data:IProduct){
        message.success("Thêm sản phẩm "+data.name)
        dispath({type:'addtocart',payload:cartstate.count+1});
        const cart=localStorage.getItem("cart")
        if(!cart){
            localStorage.setItem("cart",JSON.stringify([data]))
        }else{
            console.log(JSON.parse(cart));
            const parsedCart = JSON.parse(cart);
            const updatedCart = [...parsedCart, data];
            localStorage.setItem("cart",JSON.stringify(updatedCart))
        }
    }
    return(
        <div className="max-w-7xl mx-auto px-4 py-2 mt-10">
            <h2 className="text-2xl md:text-4xl !font-extrabold text-center mb-6">
                {title}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {products.map((item:IProduct)=>(
                    <div key={item.id} className="bg-white p-3 md:p-4 rounded-xl">
                        <img src={item.image} className="w-full h-40 md:h-48 object-cover rounded-lg mb-2" onClick={()=>{nav('/detail/'+item.id)}} />
                        <h3 className="text-sm md-text-base font-medium line-clamp-2">{item.name}</h3>
                        <div>
                            ⭐⭐⭐⭐⭐
                            <span>4.5/5</span>
                        </div>
                        <p className="font-bold text-sm md:text-lg">
                            ${item.price}
                        </p>
                        <Button onClick={()=>{
                            AddCart(item)
                        }} type="primary">
                            Thêm vào giỏ hàng
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProductItem