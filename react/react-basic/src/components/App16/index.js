import {BarChart} from './BarChart'

const App16 = () => {
    return (<div>
        <BarChart
            xData={['Vue', 'React', 'Angular']}
            sData={[200, 500, 100]}
            style={{width: '800px', height: '300px'}}/>
    </div>)
}
export default App16
