import React, {useEffect, useState} from 'react';
import axios from 'axios';

const App4 = () => {
    //使用useState
    const [listData, setListData] = useState([]);

    //使用useEffect,页面加载调用
    useEffect(() => {
        // 发起GET请求获取数据,后台配置了跨域处理,或者使用nginx进行代理转发
        axios.get('http://geek.itheima.net/v1_0/channels')
            .then(response => {
                setListData(response.data.data.channels);
            })
            .catch(error => {
                // 处理请求错误
                console.error('Error fetching list data:', error);
            });
    }, []); // 空数组作为依赖项，表示只在组件挂载时执行一次请求

    return (
        <div>
            <h2>List Data:</h2>
            <ul>
                {listData.map(item => <li key={item.id}>{item.id}->{item.name}</li>)}
            </ul>
        </div>
    );
};

export default App4;
