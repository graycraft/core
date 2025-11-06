import DATE from '#src/constant/date.mts';
import REGEXP from '#src/constant/regexp.mts';

describe('`DATE_ISO`', () => {
  test('Expect `DATE_ISO.test("1970-01-01T00:00:00Z")` to be `true`.', () => {
    expect(REGEXP.DATE_ISO_EPOCH.test('1970-01-01T00:00:00Z')).toBe(true);
  });
  test('Expect `DATE_ISO.test("1970-01-01T00:00:00.000Z")` to be `true`.', () => {
    expect(REGEXP.DATE_ISO_EPOCH.test('1970-01-01T00:00:00.000Z')).toBe(true);
  });
});
describe('`DATE_STRING`', () => {
  test('Expect `DATE_STRING.test("Thu Jan 01 1970 05:00:00 GMT+0000 (UTC)")` to be `true`.', () => {
    expect(REGEXP.DATE_STRING.test('Thu Jan 01 1970 05:00:00 GMT+0000 (UTC)')).toBe(true);
  });
  test('Expect `DATE_STRING.test("Thu Jan 01 1970 05:00:00 GMT+0500 (Yekaterinburg Standard Time)")` to be `true`.', () => {
    expect(
      REGEXP.DATE_STRING.test('Thu Jan 01 1970 05:00:00 GMT+0500 (Yekaterinburg Standard Time)'),
    ).toBe(true);
  });
  test('Expect `DATE_STRING.test("Thu Jan 01 1970 00:00:00 GMT+0500 (Екатеринбург, стандартное время)")` to be `true`.', () => {
    expect(
      REGEXP.DATE_STRING.test(
        'Thu Jan 01 1970 00:00:00 GMT+0500 (Екатеринбург, стандартное время)',
      ),
    ).toBe(true);
  });
  test('Expect `DATE_STRING.test(new Date(DATE.EPOCH_ISO).toString())` to be `true`.', () => {
    expect(REGEXP.DATE_STRING.test(new Date(DATE.EPOCH_ISO).toString())).toBe(true);
  });
  test('Expect `DATE_STRING.test(new Date(DATE.EPOCH_RFC).toString())` to be `true`.', () => {
    expect(REGEXP.DATE_STRING.test(new Date(DATE.EPOCH_RFC).toString())).toBe(true);
  });
});
