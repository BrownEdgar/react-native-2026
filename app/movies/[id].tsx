import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const Details = () => {
  const { ids } = useLocalSearchParams()
  return (
    <View>
      <Text>Details {ids}</Text>
    </View>
  )
}

export default Details

const styles = StyleSheet.create({})