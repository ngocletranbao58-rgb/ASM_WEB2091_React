import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"
import type { AddCategory, ICategory } from "../../../interface/product";
import { Button, message, Form, Input } from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect } from "react";


function AddCate() {
    const nav = useNavigate();
    const { id } = useParams();
    const [form] = useForm();
    const { data, isLoading } = useQuery<ICategory>({
        queryKey: ["category", id],
        queryFn: async () => {
            const { data } = await axios.get(`http://localhost:3000/categories/` + id);
            return data
        },
        enabled: !!id,
        staleTime: Infinity
    });
    useEffect(() => {
        if (data) {
            form.setFieldsValue(data);
        }
    }, [data, form])
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (value: AddCategory) => {
            if (id) {
                const { data } = await axios.put(`http://localhost:3000/categories/` + id, value);
                return data
            } else {
                const { data } = await axios.post(`http://localhost:3000/categories`, value);
                return data
            }
        },
        onSuccess: (value: ICategory) => {
            message.success("Thêm mới thành công");
            nav("/admin/category")
            if (queryClient.getQueryData(["categories"])) {
                queryClient.setQueryData(["categories"], (dataOld: ICategory[]) => dataOld.map(item => item.id == id ? value : item))
                queryClient.invalidateQueries({ queryKey: ["categories"] });
            }
        },
        onError: (err) => {
            message.error("Thêm mới thất bại");
            console.log(err);
        }
    })
    const onFinish = (productdata: AddCategory) => {
        // console.log(productdata);
        mutation.mutate(productdata)
    }
    if (id && isLoading) return <div>Đang loading...</div>
    return (
        <div>
            <h1 className="text-center text-4xl font-bold tracking-wide mb-6">Thêm mới danh mục</h1>
            <Form form={form} name="basic" labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} style={{ maxWidth: 600 }} initialValues={data} onFinish={onFinish} autoComplete="off">
                <Form.Item<AddCategory>
                    label="Tên"
                    name="name"
                    rules={[{ required: true, message: 'Nhập tên Danh mục!' }]}
                >
                    <Input />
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

export default AddCate