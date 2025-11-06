/**!
 * Regular expression constants.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp
 * @see https://www.regular-expressions.info
 * @module constant/regexp
 */

export const BTC_ADDRESS = /^(bc1|[13])[\dA-HJ-NP-Za-z]{25,59}$/,
  /** @see https://en.wikipedia.org/wiki/ISO_8601 */
  DATE_ISO_EPOCH =
    /^(19[7-9]\d|20[0-2]\d)-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01][0-9]|2[0-3]):([0-5]\d):([0-5]\d)(\.\d{3})?Z$/,
  /** @see https://en.wikipedia.org/wiki/RFC_2822#Message_format */
  DATE_RFC_EPOCH =
    /^(19[7-9]\d|20[0-2]\d)-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01][0-9]|2[0-3]):([0-5]\d):([0-5]\d)+[01]\d{3}$/,
  /**
   * Matches a string representing a date in a specific timezone.
   * Can be obtained by `new Date().toString()`, TZ value depends on the OS settings:
   * + "Thu Jan 01 1970 05:00:00 GMT+0000 (UTC)"
   * + "Thu Jan 01 1970 05:00:00 GMT+0500 (Yekaterinburg Standard Time)"
   * + "Thu Jan 01 1970 00:00:00 GMT+0500 (Екатеринбург, стандартное время)"
   */
  DATE_STRING =
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{2} -?\d{4,6} ([01]\d|2[0-3]):([0-5]\d):([0-5]\d) GMT(\+|-)[01]\d{3} \(.{3,32}\)/,
  EVM_ADDRESS = /^0x[\dA-Fa-f]{40}$/,
  EVM_TXID = /^0x[\dA-Fa-f]{64}$/,
  FLOAT64 = /^\d{0,21}.\d{1,21}$/,
  INTEGER = /^\d{1,21}$/,
  SOL_ADDRESS = /^[\dA-Za-z]{44}$/,
  /** @see https://tools.ietf.org/html/rfc3986#appendix-B */
  URI = /^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  UUID = /^[\dA-Fa-f]{8}\-([\dA-Fa-f]{4}\-){3}[\dA-Fa-f]{12}$/;

export default {
  BTC_ADDRESS,
  DATE_ISO_EPOCH,
  DATE_RFC_EPOCH,
  DATE_STRING,
  EVM_ADDRESS,
  EVM_TXID,
  FLOAT64,
  INTEGER,
  SOL_ADDRESS,
  URI,
  UUID,
};
