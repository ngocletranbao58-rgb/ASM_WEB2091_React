import { useMutation } from "@tanstack/react-query";
import { Button, Checkbox, Form, Input, message } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type { AddUser } from "../interface/user";

function Register(){
    const nav = useNavigate();
    const mutation = useMutation({
        mutationFn: async (value) => {
            const {data} = await axios.post("http://localhost:3000/register",value);
            return data
        },
        onSuccess: (data)=>{
            console.dir(data);
            message.success("Đănh ký thành công")
            nav("/login")
        },
        onError:(err)=>{
            console.dir(err);
            message.error("Đăng ký thất bại!")
        }
    })
    const onFinish = (value: AddUser) => {
        mutation.mutate(value)
    }
    return (
        <div>
            <h1>Đăng ký</h1>
            <Form
                name="basic"
                labelCol={{span:8}}
                wrapperCol={{span:16}}
                style={{maxWidth:600}}
                initialValues={{remember:true}}
                onFinish={onFinish}
                autoComplete="off"
            >
                <Form.Item<AddUser>
                    label="Email"
                    name="email"
                    rules={[{required:true, message: 'Vui lòng nhập email!'}]}
                >
                    <Input/>
                </Form.Item>
                <Form.Item<AddUser>
                    label="Password"
                    name="password"
                    rules={[{required:true, message: 'Vui lòng nhập mật khẩu!'}]}
                >
                    <Input.Password/>
                </Form.Item>
                <Form.Item name="remember" valuePropName="checked" label={null}>
                    <Checkbox>Lưu thông tin đăng ký</Checkbox>
                </Form.Item>
                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Đăng ký
                    </Button>
                </Form.Item>
            </Form>
        </div>
    )
}

export default Register