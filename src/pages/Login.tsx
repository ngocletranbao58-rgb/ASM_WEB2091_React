import { useMutation } from "@tanstack/react-query";
import { Button, Checkbox, Form, Input, message } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type { AddUser } from "../interface/user";

function Login(){
    const nav = useNavigate();
    const mutation = useMutation({
        mutationFn: async (value) => {
            const {data} = await axios.post("http://localhost:3000/login",value);
            return data
        },
        onSuccess: (data)=>{
            console.dir(data);
            message.success("Đănh nhập thành công")
            nav("/")
        },
        onError:(err)=>{
            console.dir(err);
            message.error("Đăng nhập thất bại!")
        }
    })
    const onFinish = (value: AddUser) => {
        mutation.mutate(value)
    }
    return (
        <div>
            <h1>Đăng nhập</h1>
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
                    <Checkbox>Lưu thông tin đăng nhập</Checkbox>
                </Form.Item>
                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Đăng nhập
                    </Button>
                </Form.Item>
            </Form>
        </div>
    )
}

export default Login