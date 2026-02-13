import BarChart from './component/BarChart'

const Home = () => {
    return (<div>
        <BarChart
            title={'三大框架满意度'}
            xData={['Vue', 'React', 'Angular']}
            sData={[200, 900, 100]}
            style={{width: '800px', height: '300px'}}/>
    </div>)
}
export default Home
