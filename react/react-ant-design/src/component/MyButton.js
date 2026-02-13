import React, {useState} from 'react';
import {DownloadOutlined} from '@ant-design/icons';
import {Button, Divider, Flex, Radio} from 'antd';

const MyButton = () => {
    const [size, setSize] = useState('large'); // default is 'middle'
    const [type, setType] = useState('primary');//default is 'default'
    const [shape, setShape] = useState('round');//default is 'default'
    return (
        <>
            <Divider orientation="left" plain>
                {type}-{size}-{shape}
            </Divider>
            <div>
                <Radio.Group value={size} onChange={(e) => setSize(e.target.value)}>
                    <Radio.Button value="large">large</Radio.Button>
                    <Radio.Button value="default">default</Radio.Button>
                    <Radio.Button value="small">small</Radio.Button>
                </Radio.Group>
            </div>
            <div>
                <Radio.Group value={type} onChange={(e) => setType(e.target.value)}>
                    <Radio.Button value="primary">primary</Radio.Button>
                    <Radio.Button value="default">default</Radio.Button>
                    <Radio.Button value="dashed">dashed</Radio.Button>
                    <Radio.Button value="link">linked</Radio.Button>
                    <Radio.Button value="text">text</Radio.Button>
                </Radio.Group>
            </div>
            <div>
                <Radio.Group value={shape} onChange={(e) => setShape(e.target.value)}>
                    <Radio.Button value="circle">circle</Radio.Button>
                    <Radio.Button value="round">round</Radio.Button>
                </Radio.Group>
            </div>
            <Flex gap="small" align="flex-start" vertical>
                <Flex gap="small" wrap="wrap">
                    <Button type={type} icon={<DownloadOutlined/>} size={size}/>
                    <Button type={type} shape={shape} icon={<DownloadOutlined/>} size={size}/>
                    <Button type={type} shape={shape} icon={<DownloadOutlined/>} size={size}/>
                    <Button type={type} icon={<DownloadOutlined/>} size={size}>
                        Download
                    </Button>
                    <Button type={type} shape={shape} icon={<DownloadOutlined/>} size={size}>
                        Download
                    </Button>
                    <Button type={type} icon={<DownloadOutlined/>} size={size}>
                        Download
                    </Button>
                </Flex>
            </Flex>
        </>
    );
};
export default MyButton;