import React from 'react';
import {Button, Checkbox, Form, Input} from 'antd';

const onFinish = (values) => {
    console.log(values);
};
const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
};


function App() {
    const [checked, setChecked] = React.useState(true);
    const checkHandler = () => {
        setChecked(!checked)
    }
    return <>
        <Form
            name="basic"
            labelCol={{
                span: 8,
            }}
            wrapperCol={{
                span: 16,
            }}
            style={{
                maxWidth: 600,
            }}
            initialValues={{
                remember: true,
            }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <Form.Item
                label="Username"
                name="username"
                rules={[{
                    required: true, message: 'Please input your mobile number!',
                }, {
                    pattern: /^(?:(?:\+|00)86)?1(?:(?:3[\d])|(?:4[5-7|9])|(?:5[0-3|5-9])|(?:6[5-7])|(?:7[0-8])|(?:8[\d])|(?:9[1|8|9]))\d{8}$/,
                    message: 'Please input correct mobile number!'
                }]}
            >
                <Input/>
            </Form.Item>

            <Form.Item
                label="Password"
                name="password"
                rules={[{
                    required: true, message: 'Please input your password!',
                },]}
            >
                <Input.Password/>
            </Form.Item>

            <Form.Item
                name="remember"
                valuePropName="checked"
                wrapperCol={{
                    offset: 8, span: 16,
                }}
            >
                <button style={{backgroundColor: "transparent", border: "none"}} onClick={checkHandler}>
                    <Checkbox checked={checked}>Remember me</Checkbox>
                </button>

            </Form.Item>

            <Form.Item
                wrapperCol={{
                    offset: 8, span: 16,
                }}
            >
                <Button type="primary" htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>
    </>
}

export default App;
