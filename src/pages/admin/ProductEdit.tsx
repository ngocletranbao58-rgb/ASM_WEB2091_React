import React, { Children } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Form, Input, InputNumber, message, TreeSelect } from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import TextArea from "antd/es/input/TextArea";
import type { ICategory, IProduct } from "../../interface/product";

function ProductEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { data: product, isLoading } = useQuery<IProduct>({
    queryKey: ['products', id],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/products/` + id)
      return data
    },
    staleTime: Infinity
  });
  console.log(product);

  const { data: products } = useQuery<IProduct[]>({
    queryKey: ["products"],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/products`)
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
    mutationFn: async (productData: IProduct) => {
      try {
        const { data } = await axios.put(`http://localhost:3000/products/${id}`, productData)
        return data
      } catch (error) {
        throw error
      }
    },
    onSuccess: (data: IProduct) => {
      message.success('Cập nhật thành công')
      queryClient.getQueryData(['products']) &&
        queryClient.setQueryData(['products'], (oldData: IProduct[]) => oldData.map((item) => item.id == Number(id) ? data : item))
      navigate('/admin/products')
    },
    onError: () => {
      message.error('Cập nhật thất bại!')
    },
  })
  const onFinish = (productData: IProduct) => {
    mutation.mutate(productData)
  }
  if (isLoading) return <>Đang tải...</>
  return (
    <>
      <h1 className="text-center text-4xl font-bold tracking-wide mb-6">Cập nhật sản phẩm</h1>
      <Form name='basic' labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} style={{ maxWidth: 600 }} initialValues={product} onFinish={onFinish} autoComplete="off">
        <Form.Item<IProduct>
          label='Tên sản phẩm'
          name='name'
          rules={[{ required: true, message: 'Tên không được để trống' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<IProduct>
          label='Ảnh sản phẩm'
          name='image'
          rules={[{ required: true, message: 'Ảnh không được để trống' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<IProduct>
          label='Giá tiền'
          name='price'
          rules={[{ required: true, message: 'Giá >= 1000', type: 'number', min: 1000 },]}
        >
          <InputNumber />
        </Form.Item>

        <Form.Item label="Danh mục" name="category"
          rules={[{ required: true, message: 'Bạn chưa nhập danh mục!' }]}>
          <TreeSelect
            treeData={
              categories && categories.map(item => ({
                title: item.name, value: item.name, Children: products && products.filter(product => product.category === item.name).map(product => ({
                  title: product.name
                }))
              }
              ))
            }
          />
        </Form.Item>
        <Form.Item label="Mô tả" name="descript"
          rules={[{ required: true, message: 'Bạn chưa nhập mô tả!' }]}>
          <TextArea rows={4} />
        </Form.Item>

        <Form.Item label={null}>
          <Button type='primary' htmlType='submit'>Cập nhật</Button>
        </Form.Item>
      </Form>
    </>
  )
}

export default ProductEdit