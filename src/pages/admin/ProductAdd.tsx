import { SunFilled } from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type { AddProduct, ICategory, IProduct } from "../../interface/product";
import { Input, InputNumber, message, TreeSelect, Form, Button } from "antd";
import { Children } from "react";
import TextArea from "antd/es/input/TextArea";

function ProductAdd() {
  const nav = useNavigate();
  const { data: products } = useQuery<IProduct[]>({
    queryKey: ["products"],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/products`);
      return data
    },
    staleTime: Infinity
  });
  const { data: categories } = useQuery<ICategory[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/categories`);
      return data
    },
    staleTime: Infinity
  });
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationKey: ["products"],
    mutationFn: async (value: AddProduct) => {
      try {
        const { data } = await axios.post(`http://localhost:3000/products`, value);
        return data
      } catch (error) {
        throw error
      }
    },
    onSuccess: (value: AddProduct) => {
      message.success("Thêm mới thành công");
      nav("/admin/products");
      if (queryClient.getQueryData(["products"])) {
        queryClient.setQueryData(["products"], (dataOld: IProduct[]) => [...dataOld, value])
      }
    },
    onError: (err) => {
      message.error("Thêm mới thất bại");
      console.log(err);
    }
  })
  const onFinish = (productdata: AddProduct) => {
    // console.log(productdata);
    mutation.mutate(productdata)
  }
  return (
    <div>
      <h1 className="text-center text-4xl font-bold tracking-wide mb-6">Thêm mới sản phẩm</h1>
      <Form name='basic' labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} style={{ maxWidth: 600 }} initialValues={{ remember: true }} onFinish={onFinish} autoComplete="off">
        <Form.Item<AddProduct>
          label="Tên"
          name="name"
          rules={[{ required: true, message: 'Bạn chưa nhập tên!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<AddProduct>
          label="Ảnh"
          name="image"
          rules={[{ required: true, message: 'Bạn chưa nhập ảnh!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<AddProduct>
          label="Giá"
          name="price"
          rules={[{ required: true, message: 'Giá phải >= 1000!', type: "number", min: 1000 }]}
        >
          <InputNumber />
        </Form.Item>
        <Form.Item label="Danh mục" name="category"
          rules={[{ required: true, message: 'Bạn chưa nhập danh mục!' }]}>
          <TreeSelect
            treeData={
              categories && categories.map(item => (
                {
                  title: item.name, value: item.name, Children: products && products
                    .filter(product => product.category === item.name)
                    .map(product => ({
                      title: product.name
                    }))
                }
              ))
            }
          />
        </Form.Item>
        <Form.Item label="Mô tả" name="descript"
          rules={[{ required: true, message: 'bạn chưa nhập mô tả!' }]}>
          <TextArea rows={4} />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Thêm mới
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}

export default ProductAdd