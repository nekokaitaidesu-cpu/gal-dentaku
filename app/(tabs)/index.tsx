/* コードを上書きしてみて👇 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Vibration } from 'react-native';

export default function GalCalc() {
  const [display, setDisplay] = useState('0');
  const [galMessage, setGalMessage] = useState('数字入れてょ！ﾏﾁﾞ暇ｗ');

  // ギャル語のバリエーション
  const galPhrases = [
    "？だる～～。こんなの超簡単。{result}じゃん。",
    "とか、ｩヶるんだけどｗ 答えゎ{result}だょ！✨",
    "とか計算させるとかﾏﾁﾞ病む。どーせ{result}だしｗ",
    "の答え、{result}っしょ！ちょー余裕！✌️",
    "？数学とかﾏﾁﾞ無理ｗ でも答えゎ{result}だょ！💖"
  ];

  const handlePress = (value: string) => {
    Vibration.vibrate(30);
    if (value === '=') {
      try {
        // 簡単な計算を実行
        const result = eval(display);
        const randomPhrase = galPhrases[Math.floor(Math.random() * galPhrases.length)];
        
        // ギャル文字変換（簡易版）
        let message = randomPhrase.replace('{result}', result.toString());
        setGalMessage(message);
        setDisplay(result.toString());
      } catch (e) {
        setGalMessage("計算ミスってんじゃんｗ ﾏﾁﾞ意味不！");
      }
    } else if (value === 'C') {
      setDisplay('0');
      setGalMessage('ﾘｾｯﾄしたぉ！次なにするー？');
    } else {
      setDisplay(display === '0' ? value : display + value);
    }
  };

  const CalcButton = ({ label, color = '#ff79c6' }: { label: string, color?: string }) => (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor: color }]} 
      onPress={() => handlePress(label)}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.bubble}>
        <Text style={styles.galText}>🎀 ｷﾞｬﾙ電卓 🎀</Text>
        <Text style={styles.galMessage}>{galMessage}</Text>
      </View>

      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.row}>
          <CalcButton label="7" /><CalcButton label="8" /><CalcButton label="9" /><CalcButton label="/" color="#bd93f9" />
        </View>
        <View style={styles.row}>
          <CalcButton label="4" /><CalcButton label="5" /><CalcButton label="6" /><CalcButton label="*" color="#bd93f9" />
        </View>
        <View style={styles.row}>
          <CalcButton label="1" /><CalcButton label="2" /><CalcButton label="3" /><CalcButton label="-" color="#bd93f9" />
        </View>
        <View style={styles.row}>
          <CalcButton label="0" /><CalcButton label="C" color="#ff5555" /><CalcButton label="=" color="#50fa7b" /><CalcButton label="+" color="#bd93f9" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffdef2', // ギャルっぽいピンク！
    paddingTop: 60,
    alignItems: 'center',
  },
  bubble: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 30,
    width: '90%',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#ff79c6',
  },
  galText: {
    fontSize: 14,
    color: '#ff79c6',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  galMessage: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
    lineHeight: 24,
  },
  displayContainer: {
    backgroundColor: '#333',
    width: '90%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  displayText: {
    fontSize: 40,
    color: '#50fa7b',
    fontWeight: 'bold',
  },
  grid: {
    width: '90%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
});