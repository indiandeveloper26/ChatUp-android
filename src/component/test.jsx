import { View, Text, Button, Alert } from 'react-native'
import React from 'react'
import axios from 'axios'

const test = () => {
    const getall=async()=>{
        try {
          const gtapi=await axios.get('https://final-chat-sever-1-1.onrender.com/')
      
           Alert.alert("Data",)
           console.log(gtapi)
        } catch (error) {
        //   Alert.alert("error")
          console.warn('eror',error)
        }
      
         
        }

  return (
    <View>
      <Text>test</Text>

      <Button title='ai call' onPress={()=>getall()}></Button>
    </View>
  )
}

export default test