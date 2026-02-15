import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../../theme/colors';

type PieChartProps = {
  size?: number;
  green: number;
  yellow: number;
  red: number;
};

type Segment = {
  value: number;
  color: string;
};

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildSlicePath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

export function PieChart({ size = 100, green, yellow, red }: PieChartProps) {
  const total = green + yellow + red;
  const radius = size / 2;
  const center = radius;
  const segments: Segment[] = [
    { value: green, color: colors.decisionGreen },
    { value: yellow, color: colors.decisionYellow },
    { value: red, color: colors.decisionRed },
  ];

  if (total === 0) {
    return (
      <View style={styles.container}>
        <Svg width={size} height={size}>
          <Circle
            cx={center}
            cy={center}
            r={radius}
            fill="rgba(0,0,0,0.12)"
          />
        </Svg>
      </View>
    );
  }

  const nonZeroSegments = segments.filter((segment) => segment.value > 0);

  if (nonZeroSegments.length === 1) {
    return (
      <View style={styles.container}>
        <Svg width={size} height={size}>
          <Circle
            cx={center}
            cy={center}
            r={radius}
            fill={nonZeroSegments[0].color}
          />
        </Svg>
      </View>
    );
  }

  let startAngle = 0;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {segments.map((segment) => {
          if (segment.value === 0) {
            return null;
          }

          const sweep = (segment.value / total) * 360;
          const endAngle = startAngle + sweep;
          const path = buildSlicePath(center, center, radius, startAngle, endAngle);
          const element = <Path key={`${segment.color}-${startAngle}`} d={path} fill={segment.color} />;
          startAngle = endAngle;
          return element;
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
