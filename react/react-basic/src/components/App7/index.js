import React, {useEffect, useState} from 'react';
import axios from 'axios';

const Son = () => {
    //使用useState
    const [listData, setListData] = useState([]);
    //使用useEffect
    useEffect(() => {
        const timer = setInterval(() => {
            // 发起GET请求获取数据
            axios.get('http://geek.itheima.net/v1_0/channels')
                .then(response => {
                    setListData(response.data.data.channels);
                })
                .catch(error => {
                    // 处理请求错误
                    console.error('Error fetching list data:', error);
                });
            console.log("Hello world!", new Date());
        }, 5000)

        return () => {
            // 清除副作用(组件卸载时)
            clearInterval(timer)
        }
    }, []); // 空数组作为依赖项，表示只在组件挂载时执行一次请求

    return (<div>
        <h2>List Data:</h2>
        <ul>
            {listData.map(item => <li key={item.id}>{item.id}->{item.name}</li>)}
        </ul>
    </div>);
};


const App7 = () => {
    // 通过条件渲染模拟组件卸载
    const [show, setShow] = useState(true)
    return (<div>
        {show && <Son/>}
        <button onClick={() => setShow(!show)}>卸载或装配Son组件</button>
    </div>)
}

export default App7;
