import {Link, useNavigate} from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate()
    return (<div>
        我是登录页
        {/* 声明式的写法 */}
        <Link to="/article">跳转到文章页</Link>
        {/* 命令式的写法 */}
        <div>
            <button onClick={() => navigate('/article')}>跳转到文章页</button>
        </div>
        <div>
            <button onClick={() => navigate('/search-article?id=1001&name=rose')}>searchParams传参</button>
        </div>
        <div>
            <button onClick={() => navigate('/article/1001/jack')}>params传参</button>
        </div>
    </div>)
}

export default Login
