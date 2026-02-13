import {useEffect, useRef} from 'react'
import * as echarts from 'echarts'

const App12 = () => {
    const chartRef = useRef(null)
    useEffect(() => {
        // 1. 生成实例
        const myChart = echarts.init(chartRef.current)
        // 2. 准备图表参数
        const option = {
            xAxis: {
                type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            }, yAxis: {
                type: 'value'
            }, series: [{
                data: [120, 200, 150, 80, 70, 110, 130], type: 'bar'
            }]
        }
        // 3. 渲染参数
        myChart.setOption(option)
    }, [])

    return (<div>
            <div ref={chartRef} style={{width: '800px', height: '300px'}}/>
        </div>)
}

export default App12
