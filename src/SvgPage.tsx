import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import Svg, {Circle, Rect, Text as SvgText, LinearGradient, Stop, Defs} from 'react-native-svg';

const SvgPage: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native SVG Demo</Text>
      
      <Svg width="200" height="200" viewBox="0 0 200 200">
        <Defs>
          <LinearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#4285F4" stopOpacity="1" />
            <Stop offset="100%" stopColor="#0F9D58" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Circle cx="100" cy="100" r="80" fill="url(#grad1)" />
        <Rect x="70" y="70" width="60" height="60" fill="white" rx="10" />
        <SvgText
          x="100"
          y="110"
          fontSize="20"
          fill="#333"
          textAnchor="middle"
          fontFamily="Arial, sans-serif">
          SVG
        </SvgText>
      </Svg>
      
      <Text style={styles.description}>
        This page displays an SVG image using react-native-svg
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  description: {
    marginTop: 30,
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    paddingHorizontal: 20,
  },
});

export default SvgPage;