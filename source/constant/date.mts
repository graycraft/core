/**!
 * Date constants.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toDateString
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toString
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toTimeString
 * @see https://en.wikipedia.org/wiki/ISO_8601
 * @see https://en.wikipedia.org/wiki/List_of_UTC_offsets
 * @see https://en.wikipedia.org/wiki/RFC_2822#Message_format
 * @see https://www.iana.org/time-zones
 * @module constant/date
 */

export const EPOCH_ISO = '1970-01-01T00:00:00.000Z',
  EPOCH_RFC = '1970-01-01T00:00:00+00:00',
  EPOCH_STRING = 'Thu Jan 01 1970 00:00:00 GMT+0000 (UTC)',
  EPOCH_YEAR = 1970,
  TIME_SECOND = 1e3,
  TIME_MINUTE = TIME_SECOND * 60,
  TIME_HOUR = TIME_MINUTE * 60,
  TIME_DAY = TIME_HOUR * 24,
  TIME_MAX = TIME_DAY * 1e8,
  TIME_MIN = -TIME_MAX,
  TIME_YEAR = TIME_DAY * 365,
  TIME_YEAR_LEAP = TIME_YEAR + TIME_DAY,
  /** @todo Calculate maximum year value dynamically. */
  TIME_YEAR_MAX = 275760,
  /** @todo Calculate minimum year value dynamically. */
  TIME_YEAR_MIN = -271820;

export default {
  EPOCH_ISO,
  EPOCH_RFC,
  EPOCH_STRING,
  EPOCH_YEAR,
  TIME_DAY,
  TIME_HOUR,
  TIME_MAX,
  TIME_MIN,
  TIME_MINUTE,
  TIME_SECOND,
  TIME_YEAR,
  TIME_YEAR_LEAP,
  TIME_YEAR_MAX,
  TIME_YEAR_MIN,
};
