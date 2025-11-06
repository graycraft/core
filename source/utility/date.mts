/**!
 * Date utilities.
 *
 * @see https://en.wikipedia.org/wiki/20th_century
 * @see https://en.wikipedia.org/wiki/Leap_day
 * @see https://en.wikipedia.org/wiki/Leap_second
 * @see https://en.wikipedia.org/wiki/Leap_year
 * @see https://en.wikipedia.org/wiki/Unix_time
 * @see https://developer.mozilla.org/en-US/docs/Glossary/Unix_time
 * @module utility/date
 */

import {
  EPOCH_YEAR,
  TIME_YEAR,
  TIME_YEAR_MAX,
  TIME_YEAR_MIN,
  TIME_YEAR_LEAP,
} from '#src/constant/date.mts';

/**
 * Get century of a specified year.
 * @param {number} [year=EPOCH_YEAR] Year to get century from.
 * @returns {number} Century of a specified year.
 */
export const getCentury = (year: number = EPOCH_YEAR): number => {
  return Math.ceil(year / 100);
};

/**
 * Get timezone of a provided date.
 * @param {boolean} [isOffset=true] Timezone offset.
 * @returns {null | number | string} Timezone offset if the `isOffset` is truthy, else parsed string.
 */
export const getTimezone = (isOffset = true): null | number | string => {
  const date = new Date();

  if (isOffset === true) return date.getTimezoneOffset() / 60; // E.g., -5.

  return date.toTimeString().match(/(\+|-)\d{4}/)?.[0] ?? null; // E.g., "+0500".
};

/**
 * ECMAScript epoch date object, "Thu Jan 01 1970 05:00:00 GMT+0000 (UTC)".
 * @type {Date}
 */
export const epoch: Date = new Date(EPOCH_YEAR, 0, 1, (getTimezone() as number) * -1, 0, 0, 0);

/**
 * Translate specified year to an amount of milliseconds elapsed since the ECMAScript/Unix epoch.
 * @param {number} [year=EPOCH_YEAR] Year to translate milliseconds from.
 * @returns {null | number} Amount of milliseconds elapsed since the ECMAScript/Unix epoch.
 */
export const toMilliseconds = (year = EPOCH_YEAR): null | number => {
  if (TIME_YEAR_MIN <= year && year <= TIME_YEAR_MAX) {
    const years = year - EPOCH_YEAR;

    let century = getCentury(year),
      leap = Math.round((years - 1) / 4);

    if (century < 21) {
      while (century < 21) {
        if (century % 4 !== 0) leap++;
        century++;
      }
    } else if (century > 21) {
      while (century > 21) {
        if ((century - 1) % 4 !== 0) leap--;
        century--;
      }
    }

    return (years - leap) * TIME_YEAR + leap * TIME_YEAR_LEAP;
  }

  return null;
};

export default {
  epoch,
  getCentury,
  getTimezone,
  toMilliseconds,
};
