import type {ChannelItem} from '@/apis/Channels.ts'
import {fetchChannelAPI} from '@/apis/Channels.ts'
import {useEffect, useState} from 'react'

//自定义hook函数的使用,useXxx, return {}
function useFetchChannels() {
    const [channels, setChannels] = useState<ChannelItem[]>([])
    useEffect(() => {
        async function getChannels() {
            try {
                const {data} = await fetchChannelAPI()
                setChannels(data.data.channels)
            } catch (error) {
                throw new Error('fetch channels error')
            }
        }
        getChannels()
    }, [])
    return {
        channels,
    }
}

export {useFetchChannels}
