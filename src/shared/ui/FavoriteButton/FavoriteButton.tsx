import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';

import { haptics } from '@/shared/utils';
import { useAppTheme } from '@/theme';

import { IconButton } from '../IconButton';
import { useFavoritePop } from './useFavoritePop';

export type FavoriteButtonProps = {
  isSaved: boolean;
  onToggle: () => void;
  /** Names what is saved, for lists where several hearts are on screen. */
  itemName?: string;
  /** Gives the heart a backing so it stays readable over a photo. */
  isFilled?: boolean;
  testID?: string;
};

/** Heart toggle for saving a city, route or experience, with a pop and haptic feedback. */
export function FavoriteButton({
  isSaved,
  onToggle,
  itemName,
  isFilled = false,
  testID,
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  const { colors } = useAppTheme();
  const { animatedStyle, pop } = useFavoritePop();
  const action = isSaved ? t('common.actions.unsave') : t('common.actions.save');
  return (
    <Animated.View style={animatedStyle}>
      <IconButton
        icon={isSaved ? 'heart' : 'heart-outline'}
        accessibilityLabel={itemName === undefined ? action : `${itemName}, ${action}`}
        isFilled={isFilled}
        isSelected={isSaved}
        color={isSaved ? colors.accent : colors.textPrimary}
        onPress={() => {
          if (!isSaved) {
            pop();
          }
          onToggle();
          haptics.light();
        }}
        {...(testID !== undefined && { testID })}
      />
    </Animated.View>
  );
}
