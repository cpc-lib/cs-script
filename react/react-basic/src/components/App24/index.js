//类组件的生命周期函数
import {Component, useState} from 'react'

class Counter extends Component {
    //定义状态量
    state = {
        count: 0
    }

    //事件回调
    clickAddHandler = () => {
        console.log("add clicked")
        this.setState({
            count: this.state.count + 1
        })
    }

    clickMinusHandler = () => {
        console.log("minus clicked")
        this.setState({
            count: this.state.count - 1
        })
    }

    //渲染完成时调用
    componentDidMount() {
        console.log("组件渲染完毕,请求发送起来")
        this.timer = setInterval(() => {
            console.log("定时器运行中")
        }, 1000)
    }

    //组件卸载后执行，用于清除副作用，定时器等
    componentWillUnmount() {
        console.log("组件被卸载了")
        clearInterval(this.timer)
    }


    //ui模板（jsx）
    render() {
        return <div>
            <button onClick={this.clickAddHandler} style={{height: "20px", marginRight: "10px"}}>+</button>
            {this.state.count}
            <button onClick={this.clickMinusHandler} style={{height: "20px", marginLeft: "10px"}}>-</button>
        </div>
    }
}

function App24() {
    const [show, setShow] = useState(true)
    const clickHandler = () => {
        setShow(!show)
    }
    return (
        <div>
            {show && <Counter/>}
            <button onClick={clickHandler}>Toggle</button>
        </div>
    )
}

export default App24
