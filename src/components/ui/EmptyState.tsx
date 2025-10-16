import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  style?: any;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'info-outline',
  title,
  description,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Icon name={icon} size={48} color={COLORS.text.secondary} />
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    marginTop: SPACING.sm,
    textAlign: 'center',
    lineHeight: 22,
  },
});
