import { useEffect, useMemo } from 'react';

import { View } from 'react-native';

import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import Animated, {
  FadeIn,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { Button, Text } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';
import { globeColors, useAppTheme, useThemedStyles } from '@/theme';

import { CARD_BLUR, makeCardPlacement, makeStyles } from './GlobeStage.styles';

import type { RegionSummary } from '../engine';

const AnimatedPath = Animated.createAnimatedComponent(Path);

/** The line leaves the pin from its side, rises at a slant and then straight up to the card. */
const PIN_CLEARANCE = 9;
const SLANT = 26;
const RISE = 22;
/** A small bead where the line meets the card. */
const END_DOT = 2.5;
const MAX_CARD_WIDTH = 320;

type RegionCalloutProps = {
  summary: RegionSummary;
  /** Where the chosen pin settles once the globe has turned, and the stage it sits in. */
  anchor: { x: number; y: number };
  stage: { width: number; height: number };
  /** Waits for the globe to finish turning. */
  delay: number;
  onExplore: () => void;
};

/** A thin line out of the side of the chosen pin to a frosted card about the region. */
export function RegionCallout({ summary, anchor, stage, delay, onExplore }: RegionCalloutProps) {
  const { t, i18n } = useTranslation();
  const { spacing, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const drawn = useSharedValue(isReducedMotion ? 1 : 0);

  const side = PIN_CLEARANCE * Math.SQRT1_2;
  const start = { x: anchor.x + side, y: anchor.y - side };
  const bend = { x: start.x + SLANT, y: start.y - SLANT };
  const end = { x: bend.x, y: bend.y - RISE };
  const length = SLANT * Math.SQRT2 + RISE;

  useEffect(() => {
    if (!isReducedMotion) {
      drawn.set(withDelay(delay, withTiming(1, { duration: motion.durationBase })));
    }
  }, [delay, drawn, isReducedMotion, motion.durationBase]);

  const placement = useMemo(
    () =>
      makeCardPlacement(
        { width: stage.width, height: stage.height },
        { x: end.x, y: end.y },
        Math.min(MAX_CARD_WIDTH, stage.width - spacing.lg * 2),
        spacing.lg,
      ),
    [end.x, end.y, spacing.lg, stage.height, stage.width],
  );

  const lineProps = useAnimatedProps(() => ({ strokeDashoffset: length * (1 - drawn.get()) }));

  const isSoon = summary.cityCount === 0;
  const region = t(`travel.area.${summary.area}`);
  const facts = isSoon
    ? null
    : [
        t('globe.callout.routes', { count: summary.routeCount }),
        t('globe.callout.cities', { count: summary.cityCount }),
      ].join(' · ');

  return (
    <>
      <Svg
        width={stage.width}
        height={stage.height}
        style={styles.calloutLine}
        pointerEvents="none"
      >
        <AnimatedPath
          d={`M${start.x} ${start.y}L${bend.x} ${bend.y}L${end.x} ${end.y}`}
          stroke={globeColors.pin}
          strokeWidth={1.25}
          strokeLinejoin="round"
          fill="none"
          strokeDasharray={`${length} ${length}`}
          animatedProps={lineProps}
        />
        <Circle cx={end.x} cy={end.y} r={END_DOT} fill={globeColors.pin} />
      </Svg>
      <Animated.View
        {...(!isReducedMotion && { entering: FadeIn.delay(delay + motion.durationBase / 2) })}
        style={[styles.card, placement.card]}
        accessibilityLiveRegion="polite"
        testID="globe-callout"
      >
        <View style={styles.cardGlass} pointerEvents="none">
          <BlurView intensity={CARD_BLUR} tint="dark" style={styles.cardBlur} />
          <View style={[styles.cardFill, styles.cardTint]} />
          <LinearGradient
            colors={[globeColors.glassSheen, 'transparent']}
            style={styles.cardSheen}
          />
        </View>
        <View style={styles.cardTitle}>
          <Text variant="h3" color="onImage" accessibilityRole="header">
            {region}
          </Text>
          {facts !== null && (
            <Text variant="caption" color="onImage" style={styles.cardFacts}>
              {facts}
            </Text>
          )}
        </View>
        {summary.fromAmount === null ? (
          <Text variant="bodySmall" color="onImage">
            {t('globe.callout.soon')}
          </Text>
        ) : (
          <Text variant="bodySmall" color="onImage">
            {t('globe.callout.from', { amount: formatMoney(summary.fromAmount, i18n.language) })}
          </Text>
        )}
        <Button
          label={isSoon ? t('globe.callout.soonAction') : t('globe.callout.explore')}
          icon={isSoon ? 'time-outline' : 'arrow-forward'}
          iconPosition={isSoon ? 'start' : 'end'}
          onPress={onExplore}
          isDisabled={isSoon}
          isCompact
          isFullWidth
          testID="globe-explore"
        />
      </Animated.View>
    </>
  );
}
