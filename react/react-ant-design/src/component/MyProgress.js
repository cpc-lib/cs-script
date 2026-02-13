import React from 'react';
import {Progress, Space} from 'antd';

const MyProgress = () => (
    <>
        <Progress percent={30}/>
        <Progress percent={50} status="active"/>
        <Progress percent={70} status="exception"/>
        <Progress percent={100}/>
        <Progress percent={50} showInfo={false}/>
        <Space wrap>
            <Progress type="circle" percent={75}/>
            <Progress type="circle" percent={70} status="exception"/>
            <Progress type="circle" percent={100}/>
        </Space>
        <div style={{width: 170}}>
            <Progress percent={30} size="small"/>
            <Progress percent={50} size="small" status="active"/>
            <Progress percent={70} size="small" status="exception"/>
            <Progress percent={100} size="small"/>
        </div>
        <Progress
            type="circle"
            trailColor="#e6f4ff"
            percent={60}
            strokeWidth={20}
            size={14}
            format={(number) => `进行中，已完成${number}%`}
        />
        <span style={{marginLeft: 8}}>代码发布</span>
        <Space wrap>
            <Progress type="circle" percent={30} size={80}/>
            <Progress type="circle" percent={70} size={80} status="exception"/>
            <Progress type="circle" percent={100} size={80}/>
        </Space>
        <Space direction="vertical">
            <Progress percent={50}/>
            <Progress percent={50} size="small"/>
            <Progress percent={50} size={[300, 20]}/>
        </Space>
        <br/>
        <br/>
        <Space size={30}>
            <Progress type="circle" percent={50}/>
            <Progress type="circle" percent={50} size="small"/>
            <Progress type="circle" percent={50} size={20}/>
        </Space>
        <br/>
        <br/>
        <Space size={30}>
            <Progress type="dashboard" percent={50}/>
            <Progress type="dashboard" percent={50} size="small"/>
            <Progress type="dashboard" percent={50} size={20}/>
        </Space>
        <br/>
        <br/>
        <Space size={30} wrap>
            <Progress steps={3} percent={50}/>
            <Progress steps={3} percent={50} size="small"/>
            <Progress steps={3} percent={50} size={20}/>
            <Progress steps={3} percent={50} size={[20, 30]}/>
        </Space>
    </>
);
export default MyProgress;