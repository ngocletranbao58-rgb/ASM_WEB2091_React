import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { Button, message, Popconfirm, Table } from "antd";
import { useNavigate } from "react-router-dom";
import type { IProduct } from "../../interface/product";

function Products() {
  const { data, isLoading } = useQuery<IProduct[]>({
    queryKey: ['products'],
    queryFn: async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/products`)
        return data
      } catch (error) {
        throw error
      }
    },
    staleTime: Infinity,
  });
  const QueryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: async (id: number) => {
      try {
        await axios.delete(`http://localhost:3000/products/` + id)
        return id
      } catch (error) {
        throw error
      }
    },
    onSuccess: (id: number) => {
      message.success("Xóa thành công")
      QueryClient.getQueryData(['products']) &&
        QueryClient.setQueryData(['products'], (data: IProduct[]) => data.filter(item => item.id !== id))
    },
    onError: (err) => {
      message.error("Xóa thất bại!");
      console.log(err);
    },
  });
  const Navigate = useNavigate()
  const columns = [
    {
      title: 'STT',
      dataIndex: 'key',
      key: 'key',
      render: (_: any, __: any, index: number) => index + 1
    },
    {
      title: 'Ảnh sản phẩm',
      dataIndex: 'image',
      key: 'image',
      render: (image: string) => (<img src={image} width="100" />)
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giá tiền',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'Mô tả',
      dataIndex: 'descript',
      key: 'descript',
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Hành động',
      dataIndex: 'id',
      key: 'id',
      render: (id: number) => (
        <div className="flex gap-2">
          <Button color='primary' variant='solid' onClick={() => { Navigate(`/admin/products/edit/${id}`) }}>
            Sửa
          </Button>
          <Popconfirm
            title='Xóa sản phẩm'
            description='Bạn thực sự muốn xóa?'
            onConfirm={() => onDelete(id)}
            cancelText='Hủy'
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </div>
      ),
    },
  ]
  const onDelete = (id: number) => {
    console.log(id)
    mutation.mutate(id)
  }
  if (isLoading) return <>Đang tải...</>
  return (
    <div>
      <h1 className="text-center text-4xl font-bold tracking-wide mb-6">Danh sách sản phẩm</h1>
      {data && <Table rowKey='id' dataSource={data} columns={columns} />}
    </div>
  )
}

export default Products