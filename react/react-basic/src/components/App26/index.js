import {create} from 'zustand'
import {useEffect} from 'react'
//https://github.com/pmndrs/zustand/blob/main/docs/guides/slices-pattern.md
const URL = 'http://geek.itheima.net/v1_0/channels'

// const coutStore = create((set) => ({
//         bears: 0, increasePopulation: () => set((state) => ({bears: state.bears + 1}))
//     }))
//
// const channelStore = create((set) => ({
//     channels: [], fetchChannels: async () => {
//         const res = await fetch(URL)
//         const jsonData = await res.json()
//         console.log(jsonData)
//         set({
//             channels: jsonData.data.channels
//         })
//     }
// }))
//
// const useBoundStore = create((...a) => ({
//     ...coutStore(...a), ...channelStore(...a)
// }))


const useStore = create((set) => ({
    bears: 0,
    increasePopulation: () => set((state) => ({bears: state.bears + 1})),
    resetPopluation: () => set((state) => ({bears: 0})),
    channels: [],
    //后台接口做了crossOrigin的处理
    fetchChannels: async () => {
        const res = await fetch(URL)
        const jsonData = await res.json()
        console.log(jsonData)
        set({
            channels: jsonData.data.channels
        })
    }
}))

export default function App26() {
    //官网方式
    //const count = useBearStore((state) => state.bears)
    //const inc = useBearStore((state) => state.increasePopulation)
    //解构方式
    // const {bears, increasePopulation, channels, fetchChannels} = useBoundStore()
    const {bears, increasePopulation, resetPopluation, channels, fetchChannels} = useStore()

    //调用接口
    useEffect(() => {
        fetchChannels()
    }, [fetchChannels])

    return (<div>
        <div>{bears}</div>
        <button onClick={increasePopulation}>+</button>
        <button onClick={resetPopluation}>reset</button>
        {/*循环for遍历*/}
        <ul>
            {channels.map(item => <li key={item.id}>{item.name}</li>)}
        </ul>
    </div>)
}


