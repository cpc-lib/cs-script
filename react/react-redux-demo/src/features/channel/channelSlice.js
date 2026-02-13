import {createSlice} from "@reduxjs/toolkit"
import {channels} from './channelApi'

const initialState = {
    channelList: [],
    status: 'idle',
  };

const channelSlice = createSlice({
  name: 'channel',
  initialState,
  reducers: {
    setChannels (state, action) {
      state.channelList = action.payload
    }
  }
})

// 异步请求部分
const { setChannels } = channelSlice.actions

const fetchChannelList = () => {
  return async (dispatch) => {
    dispatch(setChannels(channels.data.data.channels))
  }
}

export const selectChannelList = (state) => state.channel.channelList;

export { fetchChannelList }

const reducer = channelSlice.reducer

export default reducer
