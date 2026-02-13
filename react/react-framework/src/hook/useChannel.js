import {useEffect, useState} from "react";
import {getChannelApi} from "@/api/article"

function useChannel() {
    // 获取频道列表
    const [channels, setChannels] = useState([])
    useEffect(() => {
        async function fetchChannels() {
            const res = await getChannelApi()
            setChannels(res.data.channels)
        }
        fetchChannels()
    }, [])
    return {
        channels
    }
}

export {useChannel}
