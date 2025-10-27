import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const onboarding = () => {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-5xl font-bold text-primary">Onboarding</Text>
      <Text className="text-2xl font-bold text-light-300">Welcome to the app!</Text>
    </View>
  )
}

export default onboarding

const styles = StyleSheet.create({})