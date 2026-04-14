import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { ICategory } from "../../../interface/product";
import { Button, message, Table } from "antd";
import { Link } from "react-router-dom";

function ListCate() {
    const { data, isLoading } = useQuery<ICategory[]>({
        queryKey: ["categories"],
        queryFn: async () => {
            const { data } = await axios.get(`http://localhost:3000/categories`);
            return data
        },
        staleTime: Infinity
    });
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (id: number) => {
            try {
                await axios.delete(`http://localhost:3000/categories/` + id)
                return id
            } catch (error) {
                throw error
            }
        },
        onSuccess: (id: number) => {
            message.success('Xóa thành công')
            queryClient.getQueryData(['categories']) &&
                queryClient.setQueryData(['categories'], (data: ICategory[]) => data.filter(item => item.id !== id))
        },
        onError: (err) => {
            message.error('Xóa thất bại!')
            console.log(err)
        }
    });
    const columns = [
        {
            title: 'STT',
            dataIndex: 'key',
            key: 'key',
            render: (_: any, __: any, index: number) => index + 1
        },
        {
            title: 'Tên',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Hành động',
            dataIndex: 'id',
            key: 'id',
            render: (id: number) => (
                <div className="flex gap-2">
                    <Button color='primary' variant='solid'><Link to={'/admin/category/edit/' + id}>Sửa</Link></Button>
                    <Button danger onClick={() => { handleDelete(id) }}>Xóa</Button>
                </div>
            )
        },
    ];
    async function handleDelete(parmas: number) {
        if (confirm('Bạn thực sự muốn xóa?')) {
            mutation.mutate(parmas);
        }
    }
    if (isLoading) return <div>Đang loading...</div>
    console.log(data);

    return (
        <div>
            <h1 className="text-4xl font-bold tracking-wide mb-6">Danh sách danh mục</h1>
            <Table rowKey="id" dataSource={data} columns={columns} />
        </div>
    )
}

export default ListCate