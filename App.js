import React from 'react';
import {View,Text,Button,Animated,NativeModules,TextInput} from 'react-native';
const model = require('./model');
export default function App(){
  const [events,setEvents]=React.useState([]);
  return <View style={{padding:60}}><Text>Quantity: {model(events)}</Text>
    <Button title="Add" onPress={()=>setEvents(e=>[...e,{id:String(e.length+1),delta:1}])}/>
    <Button title="Replay last edit" disabled={!events.length} onPress={()=>setEvents(e=>[...e,e[e.length-1]])}/></View>;
}
