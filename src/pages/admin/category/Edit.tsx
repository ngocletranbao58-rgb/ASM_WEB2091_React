import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import type { AddCategory, ICategory } from "../../../interface/product";
import { Button, Form, Input, message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

function EditCate() {
    const queryClient = useQueryClient();
    const { id } = useParams();
    const [form] = Form.useForm();
    const { data } = useQuery({
        queryKey: ["category", id],
        queryFn: async () => {
            const res = await axios.get(`http://localhost:3000/categories/${id}`);
            return res.data;
        },
        enabled: !!id
    });
    useEffect(() => {
        if (data) {
            form.setFieldsValue(data);
        }
    }, [data, form]);
    const mutation = useMutation({
        mutationKey: ["categories"],
        mutationFn: async (value: ICategory) => {
            try {
                const { data } = await axios.put(`http://localhost:3000/categories/${value.id}`, value);
                return data
            } catch (error) {
                throw error
            }
        },
        onSuccess: (value: ICategory) => {
            message.success("Cập nhật thành công");
            if (queryClient.getQueryData(["categories"])) {
                queryClient.setQueryData(["categories"], (dataOld: ICategory[]) => dataOld.map(item => item.id === value.id ? value : item));
                setTimeout(() => {
                    navigate("/admin/category");
                });
            }
        },
        onError: (err) => {
            message.error("Cập nhật thất bại");
            console.log(err);
        }
    });
    const navigate = useNavigate();
    const onFinish = (productdata: AddCategory) => {
        // console.log(productdata);
        mutation.mutate({ ...productdata, id: Number(id) });
    }
    return (
        <div>
            <h1 className="text-center text-4xl font-bold tracking-wide mb-6">Cập nhật danh mục</h1>
            <Form form={form} name="basic" labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} style={{ maxWidth: 600 }} onFinish={onFinish} autoComplete="off">
                <Form.Item<AddCategory>
                    label="Tên"
                    name="name"
                    rules={[{ required: true, message: 'Nhập tên danh mục!' }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Cập nhật
                    </Button>
                </Form.Item>
            </Form>
        </div>
    )
}

export default EditCate