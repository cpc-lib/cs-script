import React, {useState} from 'react';
import {MinusOutlined, PlusOutlined} from '@ant-design/icons';
import {Button, QRCode, Space, theme} from 'antd';

const {useToken} = theme;

const downloadQRCode = () => {
    const canvas = document.getElementById('myqrcode')?.querySelector('canvas');
    if (canvas) {
        const url = canvas.toDataURL();
        const a = document.createElement('a');
        a.download = 'QRCode.png';
        a.href = url;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
};


const MyQRCode = () => {
    const {token} = useToken();
    const [size, setSize] = useState(160);
    const increase = () => {
        setSize((prevSize) => {
            const newSize = prevSize + 10;
            if (newSize > 300) {
                return 300;
            }
            return newSize;
        });
    };
    const decline = () => {
        setSize((prevSize) => {
            const newSize = prevSize - 10;
            if (newSize < 48) {
                return 48;
            }
            return newSize;
        });
    };

    return (
        <>

            <div id="myqrcode">
                <QRCode
                    value="https://ant.design/"
                    bgColor="#fff"
                    style={{
                        marginBottom: 16,
                    }}
                />
                <Button type="primary" onClick={downloadQRCode}>
                    Download
                </Button>
            </div>
            <Button.Group style={{marginTop: 16, marginBottom: 16}}>
                <Button onClick={decline} disabled={size <= 48} icon={<MinusOutlined/>}>
                    Smaller
                </Button>
                <Button onClick={increase} disabled={size >= 300} icon={<PlusOutlined/>}>
                    Larger
                </Button>
            </Button.Group>
            <QRCode
                errorLevel="H"
                size={size}
                iconSize={size / 4}
                value="https://ant.design/"
                icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
            />
            <Space>
                <QRCode
                    errorLevel="H"
                    value="https://ant.design/"
                    icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
                />
                <QRCode type="canvas" value="https://ant.design/"/>
                <QRCode type="svg" value="https://ant.design/"/>
                <QRCode value="https://ant.design/" color={token.colorSuccessText}/>
                <QRCode
                    value="https://ant.design/"
                    color={token.colorInfoText}
                    bgColor={token.colorBgLayout}
                />
            </Space>
        </>
    )
};
export default MyQRCode;