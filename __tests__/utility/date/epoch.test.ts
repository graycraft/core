import DATE from '#src/constant/date.mts';
import date from '#src/utility/date.mts';

describe('`epoch`', () => {
  test('Expect `epoch.toDateString()` to be `"Thu Jan 01 1970"`.', () => {
    expect(date.epoch.toDateString()).toBe('Thu Jan 01 1970');
  });
  test('Expect `epoch.toISOString()` to be `"1970-01-01T00:00:00.000Z"`.', () => {
    expect(date.epoch.toISOString()).toBe('1970-01-01T00:00:00.000Z');
  });
  test('Expect `epoch.toISOString()` to be `EPOCH_ISO`.', () => {
    expect(date.epoch.toISOString()).toBe(DATE.EPOCH_ISO);
  });
  /** These values are specific to OS settings and can not be compared. */
  /* test('Expect `epoch.toTimeString()` to be `"05:00:00 GMT+0500 (Yekaterinburg Standard Time)"`.', () => {
    expect(date.epoch.toTimeString()).toBe('05:00:00 GMT+0500 (Yekaterinburg Standard Time)');
  });
  test('Expect `epoch.toString()` to be `"Thu Jan 01 1970 05:00:00 GMT+0500 (Yekaterinburg Standard Time)"`.', () => {
    expect(date.epoch.toString()).toBe(
      'Thu Jan 01 1970 05:00:00 GMT+0500 (Yekaterinburg Standard Time)',
    );
  }); */
  test('Expect `epoch.valueOf()` to be `0`.', () => {
    expect(date.epoch.valueOf()).toBe(0);
  });
});
