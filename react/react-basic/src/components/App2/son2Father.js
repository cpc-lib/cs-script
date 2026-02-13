import {useState} from 'react'
import Big from 'big.js';

//子->父
//子组件属性onGetMsg
function Son({message}) {
    return (<div>
        {/* 在子组件中执行父组件传递过来的函数 */}
        <button onClick={() => message(sendMsg())}>send</button>
    </div>)
}

function sendMsg(){
    var a= new Big(0.0001)
    var b= new Big(0.0002)
    var plus = a.plus(b);
    console.log(plus)
    console.log(plus.toString())
    console.log(0.1+0.2)
    return plus.toString();
}


function App202() {

    //子传父(子组件的sonMsg=>msg 父组件需要定时nameSon)
    const [nameSon, setNameSon] = useState('')

    const getMsg = (nameSon) => {
        console.log(nameSon)
        setNameSon(nameSon)
    }

    return (<div>
        {/* 传递父组件中的函数到子组件 控制台输出子组件的msg 指针 message 子组件的一个属性*/}
        <Son message={getMsg}/>
        {nameSon==="0.0003"? "success":"failed"}
    </div>)
}

export default App202;
