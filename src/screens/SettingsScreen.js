import React, { useContext } from 'react';
import { View, Text, Switch } from 'react-native';
import { ThemeContext } from '../../App';

export default function SettingsScreen() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <View style={{ 
      flex: 1, 
      padding: 16, 
      backgroundColor: isDark ? '#000' : '#fff' 
    }}>
      <Text style={{ 
        fontSize: 20, 
        color: isDark ? '#fff' : '#000' 
      }}>
        Theme
      </Text>

      <View style={{ 
        flexDirection: 'row', 
        marginTop: 10, 
        alignItems: 'center' 
      }}>
        <Text style={{ color: isDark ? '#fff' : '#000', marginRight: 8 }}>Light</Text>
        <Switch 
          value={isDark} 
          onValueChange={toggleTheme} 
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isDark ? '#f5dd4b' : '#f4f3f4'}
        />
        <Text style={{ color: isDark ? '#fff' : '#000', marginLeft: 8 }}>Dark</Text>
      </View>
    </View>
  );
}
