import {Button, Card, Form, Input, message} from 'antd'
import {fetchLogin} from '@/store/module/user'
import {useDispatch} from 'react-redux'
import {useNavigate} from 'react-router-dom'
import './index.scss'
import logo from '@/asset/logo.png'
import type {LoginParam} from "@/api/user.ts";
import {AppDispatch} from "@/store";

const Login = () => {
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()
    const onFinish = async (values: LoginParam) => {
        console.log(values)
        await dispatch(fetchLogin(values))
        navigate('/')
        message.success('登录成功')
    };
    return (
        <div className="login">
            <Card className="login-container">
                <img className="login-logo" src={logo} alt=""/>
                {/* 登录表单 */}
                <Form onFinish={onFinish} validateTrigger={['onBlur']}>
                    <Form.Item
                        name="mobile"
                        rules={[
                            {required: true, message: '请输入手机号'},
                            {
                                pattern: /^1[3-9]\d{9}$/,
                                message: '手机号码格式不对'
                            }
                        ]}
                    >
                        <Input size="large" placeholder="请输入手机号"/>
                    </Form.Item>
                    <Form.Item
                        name="code"
                        rules={[
                            {required: true, message: '请输入验证码'},
                        ]}
                    >
                        <Input size="large" placeholder="请输入验证码" maxLength={6}/>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" size="large" block>
                            登录
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    )
}

export default Login
