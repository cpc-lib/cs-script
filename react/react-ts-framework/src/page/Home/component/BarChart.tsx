import {useEffect, useRef} from 'react'
import * as echarts from 'echarts'

interface Style {
    width: string,
    height: string,
}

interface Props {
    title: string,
    xData: string[],
    sData: number[],
    style: Style
}

const BarChart = (prop: Props) => {
    const chartRef = useRef(null)
    useEffect(() => {
        // 1. 生成实例
        const myChart = echarts.init(chartRef.current)
        // 2. 准备图表参数
        const option = {
            title: {
                text: prop.title
            }, xAxis: {
                type: 'category', data: prop.xData
            }, yAxis: {
                type: 'value'
            }, series: [{
                data: prop.sData, type: 'bar'
            }]
        }
        // 3. 渲染参数
        myChart.setOption(option)
    }, [prop.title, prop.sData, prop.xData])
    return <div ref={chartRef} style={prop.style}></div>
}
export default BarChart
