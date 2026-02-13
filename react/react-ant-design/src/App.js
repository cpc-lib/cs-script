import {ConfigProvider, DatePicker, Space, version} from 'antd';
import React from 'react';
import MyDatePicker from "./component/MyDatePicker";
import MyButton from "./component/MyButton";
import MyFloatButton from "./component/MyFloatButton";
import MyIcon from "./component/MyIcon";
import MyTypography from "./component/MyTypography";
import MyFlex from "./component/MyFlex";
import MyGrid from "./component/MyGrid";
import MyLayout from "./component/MyLayout";
import MySpace from "./component/MySpace";
import MyImage from "./component/MyImage";
import MyQRCode from "./component/MyQRCode";
import MyTable from "./component/MyTable";
import MyTag from "./component/MyTag";
import MyTimeline from "./component/MyTimeline";
import MyTree from "./component/MyTree";
import MyAlert from "./component/MyAlert";
import MyMessage from "./component/MyMessage";
import MyProgress from "./component/MyProgress";
import MyResult from "./component/MyResult";
import MyWatermark from "./component/MyWatermark";
import MyLoopPlayer from "./component/MyLoopPlayer";
import MyForm from "./component/MyForm";

const App: React.FC = () => (<ConfigProvider
        theme={{
            token: {
                // Seed Token，影响范围大
                colorPrimary: '#00b96b', borderRadius: 2, // 派生变量，影响范围小
                colorBgContainer: '#f6ffed',
            },
        }}
    >
        <div style={{padding: '0 24px'}}>
            <h1>antd version: {version}</h1>
            <Space>
                <DatePicker/>
            </Space>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyDatePicker/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyButton/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyIcon/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyTypography/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyFlex/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyGrid/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyLayout/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MySpace/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyImage/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyQRCode/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyTable/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyTag/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyTimeline/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyTree/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyAlert/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyMessage/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyProgress/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyResult/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyWatermark/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyLoopPlayer/>
        </div>
        <div style={{padding: '0 24px', marginTop: '20px'}}>
            <MyFloatButton/>
        </div>
    </ConfigProvider>

);
export default App;
