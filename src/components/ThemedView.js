import React from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';

export default function ThemedView({ style, children }) {
  return <View style={[{ flex: 1 }, style]}>{children}</View>;
}

ThemedView.propTypes = {
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
  children: PropTypes.node,
};