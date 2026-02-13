import {CommentOutlined, CustomerServiceOutlined} from '@ant-design/icons';
import React from 'react';
import {Divider, FloatButton} from 'antd';

const MyFloatButton: React.FC = () => (
    <>
        <Divider orientation="left" plain>
            float button
        </Divider>
        <FloatButton.Group
            trigger="click"
            type="primary"
            style={{right: 24}}
            icon={<CustomerServiceOutlined/>}
        >
            <FloatButton/>
            <FloatButton icon={<CommentOutlined/>}/>
        </FloatButton.Group>
        <FloatButton.Group
            trigger="hover"
            type="primary"
            style={{right: 94}}
            icon={<CustomerServiceOutlined/>}
        >
            <FloatButton/>
            <FloatButton icon={<CommentOutlined/>}/>
        </FloatButton.Group>
        <div style={{height: '100vh', padding: 10}}>
            <div>Scroll to bottom</div>
            <div>Scroll to bottom</div>
            <div>Scroll to bottom</div>
            <div>Scroll to bottom</div>
            <div>Scroll to bottom</div>
            <div>Scroll to bottom</div>
            <div>Scroll to bottom</div>
            <FloatButton.BackTop/>
        </div>
    </>
);

export default MyFloatButton;