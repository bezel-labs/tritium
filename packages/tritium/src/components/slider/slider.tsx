'use client';

import type { ReactNode } from 'react';
import {
  Label,
  Slider as AriaSlider,
  SliderOutput,
  SliderThumb,
  SliderTrack,
  composeRenderProps,
  type SliderProps as AriaSliderProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './slider.module.css';

export type SliderProps<T extends number | number[]> = Omit<AriaSliderProps<T>, 'children'> & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Shows the current value next to the label. */
  showOutput?: boolean;
  /** Accessible names for each thumb of a range slider, for example `['Minimum', 'Maximum']`. */
  thumbLabels?: string[];
};

/** Pass a number for one thumb, or an array of numbers for a range. */
export function Slider<T extends number | number[]>({
  className,
  label,
  showOutput = false,
  thumbLabels,
  ...props
}: SliderProps<T>) {
  return (
    <AriaSlider
      data-slot="slider"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.root, className))}
    >
      {(label != null || showOutput) && (
        <div data-slot="slider-header" className={styles.header}>
          {label != null && (
            <Label data-slot="slider-label" className={styles.label}>
              {label}
            </Label>
          )}
          {showOutput && <SliderOutput data-slot="slider-output" className={styles.output} />}
        </div>
      )}
      <SliderTrack data-slot="slider-track" className={styles.track}>
        {({ state }) => {
          const count = state.values.length;
          // A single thumb fills from the start; a range fills between its first and last thumb.
          const start = count > 1 ? state.getThumbPercent(0) * 100 : 0;
          const end = state.getThumbPercent(count - 1) * 100;
          const vertical = state.orientation === 'vertical';
          return (
            <>
              <div
                data-slot="slider-fill"
                className={styles.fill}
                style={
                  vertical
                    ? { bottom: `${start}%`, height: `${end - start}%` }
                    : { insetInlineStart: `${start}%`, width: `${end - start}%` }
                }
              />
              {state.values.map((_, index) => (
                <SliderThumb
                  key={index}
                  index={index}
                  aria-label={thumbLabels?.[index]}
                  data-slot="slider-thumb"
                  className={styles.thumb}
                />
              ))}
            </>
          );
        }}
      </SliderTrack>
    </AriaSlider>
  );
}
