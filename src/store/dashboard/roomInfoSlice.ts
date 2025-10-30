import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface RoomInfoState {
  roomType: string;
  floorNumber: string;
  count: string;
  bedType: string;
  roomView: string;
  smokingAllowed: boolean;
  extraBed: boolean;
  baseAdult: number;
  maximumAdult: number;
  maximumChildren: number;
  maximumOccupancy: number;
  basePrice: string;
  extraAdultCharge: string;
  extraChildCharge: string;
  startDate: string;
  image: string[];
}

interface MultipleRoomState {
  rooms : RoomInfoState[];
}

const defaultRoom: RoomInfoState = {
  roomType: '',
  floorNumber: '',
  count: '',
  bedType: '',
  roomView: '',
  smokingAllowed: false,
  extraBed: true,
  baseAdult: 2,
  maximumAdult: 2,
  maximumChildren: 2,
  maximumOccupancy: 2,
  basePrice: '',
  extraAdultCharge: '',
  extraChildCharge: '',
  startDate: '',
  image: [],
};

const initialState : MultipleRoomState = {
  rooms : [defaultRoom]
};


const roomInfoSlice = createSlice({
  name: 'roomInfo',
  initialState,
  reducers: {
    setRoomInfo(state, action: PayloadAction<Partial<RoomInfoState>>) {
      return {...state, ...action.payload};
    },
    addRoom(state) {
      state.rooms.push({...defaultRoom});
    },
    removeRoom(state, action : PayloadAction<number>){
      if(state.rooms.length > 1) {
        state.rooms.splice(action.payload, 1);
      }
    },
    updateRoom(state, action: PayloadAction<{roomIndex : number; roomData : Partial<RoomInfoState>}>){
      const { roomIndex , roomData} = action.payload;
      if(state.rooms[roomIndex]){
        state.rooms[roomIndex] = {...state.rooms[roomIndex] , ...roomData};
      }
    },
    resetRoomInfo() {
      return initialState;
    },
  },
});

export const {setRoomInfo, resetRoomInfo, addRoom, removeRoom, updateRoom} = roomInfoSlice.actions;
export default roomInfoSlice.reducer;
