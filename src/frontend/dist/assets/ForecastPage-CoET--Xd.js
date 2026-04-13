import { r as reactExports, C as Currency, e as WaqfType, I as InstrumentType, j as jsxRuntimeExports, b as ue } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-qKIuzWMM.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { L as Layout, T as TrendingUp, S as ShieldCheck, a as ChevronRight, b as TriangleAlert, W as Wallet, c as Building2 } from "./Layout-Bty2-QRa.js";
import { u as useWaqfForecast, a as useGetSensitivityAnalysis, b as useListWhatIfScenarios, c as useGetCorpusPreservationMetrics, d as useGetInstrumentBreakdown, e as useGetHistoricalForecastComparison, f as useCalculateBreakevenYield, F as FileDown, g as generateForecastPDF, h as generateForecastCSV, R as ResponsiveContainer, L as LineChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, i as ReferenceLine, j as Line, k as useAggregateForecast, l as useCreateWhatIfScenario, m as useDeleteWhatIfScenario, B as BarChart, n as Bar, S as SAMPLE_BREAKEVEN_RESULT, o as SAMPLE_HISTORICAL_COMPARISON, p as SAMPLE_INSTRUMENT_BREAKDOWN, q as SAMPLE_CORPUS_PRESERVATION, r as SAMPLE_WHAT_IF_SCENARIOS, s as SAMPLE_SENSITIVITY, t as SAMPLE_WAQF_FORECASTS } from "./exportForecast-BJm3PCG6.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import { D as Download } from "./download-C5soPwFA.js";
import { C as ChartColumn, Z as Zap } from "./zap-6we0COis.js";
import { L as Layers } from "./layers-tlohxaZL.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { U as Users } from "./users-8E-gWJyb.js";
import { U as User } from "./user-D4RUTJhY.js";
import "./x-BokeXKHc.js";
import "./index-C18hCNjy.js";
import "./index-DfaodXJo.js";
import "./index-C315ZKXR.js";
import "./index-CslqWXfd.js";
import "./chevron-up-DNiBIG-X.js";
import "./useMutation-Cu0zlA2H.js";
function toDate(argument) {
  const argStr = Object.prototype.toString.call(argument);
  if (argument instanceof Date || typeof argument === "object" && argStr === "[object Date]") {
    return new argument.constructor(+argument);
  } else if (typeof argument === "number" || argStr === "[object Number]" || typeof argument === "string" || argStr === "[object String]") {
    return new Date(argument);
  } else {
    return /* @__PURE__ */ new Date(NaN);
  }
}
function constructFrom(date, value) {
  if (date instanceof Date) {
    return new date.constructor(value);
  } else {
    return new Date(value);
  }
}
const minutesInMonth = 43200;
const minutesInDay = 1440;
let defaultOptions = {};
function getDefaultOptions() {
  return defaultOptions;
}
function getTimezoneOffsetInMilliseconds(date) {
  const _date = toDate(date);
  const utcDate = new Date(
    Date.UTC(
      _date.getFullYear(),
      _date.getMonth(),
      _date.getDate(),
      _date.getHours(),
      _date.getMinutes(),
      _date.getSeconds(),
      _date.getMilliseconds()
    )
  );
  utcDate.setUTCFullYear(_date.getFullYear());
  return +date - +utcDate;
}
function compareAsc(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  const diff = _dateLeft.getTime() - _dateRight.getTime();
  if (diff < 0) {
    return -1;
  } else if (diff > 0) {
    return 1;
  } else {
    return diff;
  }
}
function constructNow(date) {
  return constructFrom(date, Date.now());
}
function differenceInCalendarMonths(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  const yearDiff = _dateLeft.getFullYear() - _dateRight.getFullYear();
  const monthDiff = _dateLeft.getMonth() - _dateRight.getMonth();
  return yearDiff * 12 + monthDiff;
}
function getRoundingMethod(method) {
  return (number) => {
    const round = method ? Math[method] : Math.trunc;
    const result = round(number);
    return result === 0 ? 0 : result;
  };
}
function differenceInMilliseconds(dateLeft, dateRight) {
  return +toDate(dateLeft) - +toDate(dateRight);
}
function endOfDay(date) {
  const _date = toDate(date);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
function endOfMonth(date) {
  const _date = toDate(date);
  const month = _date.getMonth();
  _date.setFullYear(_date.getFullYear(), month + 1, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
function isLastDayOfMonth(date) {
  const _date = toDate(date);
  return +endOfDay(_date) === +endOfMonth(_date);
}
function differenceInMonths(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  const sign = compareAsc(_dateLeft, _dateRight);
  const difference = Math.abs(
    differenceInCalendarMonths(_dateLeft, _dateRight)
  );
  let result;
  if (difference < 1) {
    result = 0;
  } else {
    if (_dateLeft.getMonth() === 1 && _dateLeft.getDate() > 27) {
      _dateLeft.setDate(30);
    }
    _dateLeft.setMonth(_dateLeft.getMonth() - sign * difference);
    let isLastMonthNotFull = compareAsc(_dateLeft, _dateRight) === -sign;
    if (isLastDayOfMonth(toDate(dateLeft)) && difference === 1 && compareAsc(dateLeft, _dateRight) === 1) {
      isLastMonthNotFull = false;
    }
    result = sign * (difference - Number(isLastMonthNotFull));
  }
  return result === 0 ? 0 : result;
}
function differenceInSeconds(dateLeft, dateRight, options) {
  const diff = differenceInMilliseconds(dateLeft, dateRight) / 1e3;
  return getRoundingMethod(options == null ? void 0 : options.roundingMethod)(diff);
}
const formatDistanceLocale = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
};
const formatDistance$1 = (token, count, options) => {
  let result;
  const tokenValue = formatDistanceLocale[token];
  if (typeof tokenValue === "string") {
    result = tokenValue;
  } else if (count === 1) {
    result = tokenValue.one;
  } else {
    result = tokenValue.other.replace("{{count}}", count.toString());
  }
  if (options == null ? void 0 : options.addSuffix) {
    if (options.comparison && options.comparison > 0) {
      return "in " + result;
    } else {
      return result + " ago";
    }
  }
  return result;
};
function buildFormatLongFn(args) {
  return (options = {}) => {
    const width = options.width ? String(options.width) : args.defaultWidth;
    const format = args.formats[width] || args.formats[args.defaultWidth];
    return format;
  };
}
const dateFormats = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
};
const timeFormats = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
};
const dateTimeFormats = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
};
const formatLong = {
  date: buildFormatLongFn({
    formats: dateFormats,
    defaultWidth: "full"
  }),
  time: buildFormatLongFn({
    formats: timeFormats,
    defaultWidth: "full"
  }),
  dateTime: buildFormatLongFn({
    formats: dateTimeFormats,
    defaultWidth: "full"
  })
};
const formatRelativeLocale = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
};
const formatRelative = (token, _date, _baseDate, _options) => formatRelativeLocale[token];
function buildLocalizeFn(args) {
  return (value, options) => {
    const context = (options == null ? void 0 : options.context) ? String(options.context) : "standalone";
    let valuesArray;
    if (context === "formatting" && args.formattingValues) {
      const defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
      const width = (options == null ? void 0 : options.width) ? String(options.width) : defaultWidth;
      valuesArray = args.formattingValues[width] || args.formattingValues[defaultWidth];
    } else {
      const defaultWidth = args.defaultWidth;
      const width = (options == null ? void 0 : options.width) ? String(options.width) : args.defaultWidth;
      valuesArray = args.values[width] || args.values[defaultWidth];
    }
    const index = args.argumentCallback ? args.argumentCallback(value) : value;
    return valuesArray[index];
  };
}
const eraValues = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
};
const quarterValues = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
};
const monthValues = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
};
const dayValues = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
};
const dayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
};
const formattingDayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
};
const ordinalNumber = (dirtyNumber, _options) => {
  const number = Number(dirtyNumber);
  const rem100 = number % 100;
  if (rem100 > 20 || rem100 < 10) {
    switch (rem100 % 10) {
      case 1:
        return number + "st";
      case 2:
        return number + "nd";
      case 3:
        return number + "rd";
    }
  }
  return number + "th";
};
const localize = {
  ordinalNumber,
  era: buildLocalizeFn({
    values: eraValues,
    defaultWidth: "wide"
  }),
  quarter: buildLocalizeFn({
    values: quarterValues,
    defaultWidth: "wide",
    argumentCallback: (quarter) => quarter - 1
  }),
  month: buildLocalizeFn({
    values: monthValues,
    defaultWidth: "wide"
  }),
  day: buildLocalizeFn({
    values: dayValues,
    defaultWidth: "wide"
  }),
  dayPeriod: buildLocalizeFn({
    values: dayPeriodValues,
    defaultWidth: "wide",
    formattingValues: formattingDayPeriodValues,
    defaultFormattingWidth: "wide"
  })
};
function buildMatchFn(args) {
  return (string, options = {}) => {
    const width = options.width;
    const matchPattern = width && args.matchPatterns[width] || args.matchPatterns[args.defaultMatchWidth];
    const matchResult = string.match(matchPattern);
    if (!matchResult) {
      return null;
    }
    const matchedString = matchResult[0];
    const parsePatterns = width && args.parsePatterns[width] || args.parsePatterns[args.defaultParseWidth];
    const key = Array.isArray(parsePatterns) ? findIndex(parsePatterns, (pattern) => pattern.test(matchedString)) : (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      findKey(parsePatterns, (pattern) => pattern.test(matchedString))
    );
    let value;
    value = args.valueCallback ? args.valueCallback(key) : key;
    value = options.valueCallback ? (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      options.valueCallback(value)
    ) : value;
    const rest = string.slice(matchedString.length);
    return { value, rest };
  };
}
function findKey(object, predicate) {
  for (const key in object) {
    if (Object.prototype.hasOwnProperty.call(object, key) && predicate(object[key])) {
      return key;
    }
  }
  return void 0;
}
function findIndex(array, predicate) {
  for (let key = 0; key < array.length; key++) {
    if (predicate(array[key])) {
      return key;
    }
  }
  return void 0;
}
function buildMatchPatternFn(args) {
  return (string, options = {}) => {
    const matchResult = string.match(args.matchPattern);
    if (!matchResult) return null;
    const matchedString = matchResult[0];
    const parseResult = string.match(args.parsePattern);
    if (!parseResult) return null;
    let value = args.valueCallback ? args.valueCallback(parseResult[0]) : parseResult[0];
    value = options.valueCallback ? options.valueCallback(value) : value;
    const rest = string.slice(matchedString.length);
    return { value, rest };
  };
}
const matchOrdinalNumberPattern = /^(\d+)(th|st|nd|rd)?/i;
const parseOrdinalNumberPattern = /\d+/i;
const matchEraPatterns = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
};
const parseEraPatterns = {
  any: [/^b/i, /^(a|c)/i]
};
const matchQuarterPatterns = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
};
const parseQuarterPatterns = {
  any: [/1/i, /2/i, /3/i, /4/i]
};
const matchMonthPatterns = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
};
const parseMonthPatterns = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
};
const matchDayPatterns = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
};
const parseDayPatterns = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
};
const matchDayPeriodPatterns = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
};
const parseDayPeriodPatterns = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
};
const match = {
  ordinalNumber: buildMatchPatternFn({
    matchPattern: matchOrdinalNumberPattern,
    parsePattern: parseOrdinalNumberPattern,
    valueCallback: (value) => parseInt(value, 10)
  }),
  era: buildMatchFn({
    matchPatterns: matchEraPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseEraPatterns,
    defaultParseWidth: "any"
  }),
  quarter: buildMatchFn({
    matchPatterns: matchQuarterPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseQuarterPatterns,
    defaultParseWidth: "any",
    valueCallback: (index) => index + 1
  }),
  month: buildMatchFn({
    matchPatterns: matchMonthPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseMonthPatterns,
    defaultParseWidth: "any"
  }),
  day: buildMatchFn({
    matchPatterns: matchDayPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseDayPatterns,
    defaultParseWidth: "any"
  }),
  dayPeriod: buildMatchFn({
    matchPatterns: matchDayPeriodPatterns,
    defaultMatchWidth: "any",
    parsePatterns: parseDayPeriodPatterns,
    defaultParseWidth: "any"
  })
};
const enUS = {
  code: "en-US",
  formatDistance: formatDistance$1,
  formatLong,
  formatRelative,
  localize,
  match,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function formatDistance(date, baseDate, options) {
  const defaultOptions2 = getDefaultOptions();
  const locale = (options == null ? void 0 : options.locale) ?? defaultOptions2.locale ?? enUS;
  const minutesInAlmostTwoDays = 2520;
  const comparison = compareAsc(date, baseDate);
  if (isNaN(comparison)) {
    throw new RangeError("Invalid time value");
  }
  const localizeOptions = Object.assign({}, options, {
    addSuffix: options == null ? void 0 : options.addSuffix,
    comparison
  });
  let dateLeft;
  let dateRight;
  if (comparison > 0) {
    dateLeft = toDate(baseDate);
    dateRight = toDate(date);
  } else {
    dateLeft = toDate(date);
    dateRight = toDate(baseDate);
  }
  const seconds = differenceInSeconds(dateRight, dateLeft);
  const offsetInSeconds = (getTimezoneOffsetInMilliseconds(dateRight) - getTimezoneOffsetInMilliseconds(dateLeft)) / 1e3;
  const minutes = Math.round((seconds - offsetInSeconds) / 60);
  let months;
  if (minutes < 2) {
    if (options == null ? void 0 : options.includeSeconds) {
      if (seconds < 5) {
        return locale.formatDistance("lessThanXSeconds", 5, localizeOptions);
      } else if (seconds < 10) {
        return locale.formatDistance("lessThanXSeconds", 10, localizeOptions);
      } else if (seconds < 20) {
        return locale.formatDistance("lessThanXSeconds", 20, localizeOptions);
      } else if (seconds < 40) {
        return locale.formatDistance("halfAMinute", 0, localizeOptions);
      } else if (seconds < 60) {
        return locale.formatDistance("lessThanXMinutes", 1, localizeOptions);
      } else {
        return locale.formatDistance("xMinutes", 1, localizeOptions);
      }
    } else {
      if (minutes === 0) {
        return locale.formatDistance("lessThanXMinutes", 1, localizeOptions);
      } else {
        return locale.formatDistance("xMinutes", minutes, localizeOptions);
      }
    }
  } else if (minutes < 45) {
    return locale.formatDistance("xMinutes", minutes, localizeOptions);
  } else if (minutes < 90) {
    return locale.formatDistance("aboutXHours", 1, localizeOptions);
  } else if (minutes < minutesInDay) {
    const hours = Math.round(minutes / 60);
    return locale.formatDistance("aboutXHours", hours, localizeOptions);
  } else if (minutes < minutesInAlmostTwoDays) {
    return locale.formatDistance("xDays", 1, localizeOptions);
  } else if (minutes < minutesInMonth) {
    const days = Math.round(minutes / minutesInDay);
    return locale.formatDistance("xDays", days, localizeOptions);
  } else if (minutes < minutesInMonth * 2) {
    months = Math.round(minutes / minutesInMonth);
    return locale.formatDistance("aboutXMonths", months, localizeOptions);
  }
  months = differenceInMonths(dateRight, dateLeft);
  if (months < 12) {
    const nearestMonth = Math.round(minutes / minutesInMonth);
    return locale.formatDistance("xMonths", nearestMonth, localizeOptions);
  } else {
    const monthsSinceStartOfYear = months % 12;
    const years = Math.trunc(months / 12);
    if (monthsSinceStartOfYear < 3) {
      return locale.formatDistance("aboutXYears", years, localizeOptions);
    } else if (monthsSinceStartOfYear < 9) {
      return locale.formatDistance("overXYears", years, localizeOptions);
    } else {
      return locale.formatDistance("almostXYears", years + 1, localizeOptions);
    }
  }
}
function formatDistanceToNow(date, options) {
  return formatDistance(date, constructNow(date), options);
}
const SCENARIO_COLORS = {
  conservative: "#16a34a",
  moderate: "#f59e0b",
  aggressive: "#0d9488"
};
const INSTRUMENT_COLORS = {
  [InstrumentType.Sukuk]: "#16a34a",
  [InstrumentType.Murabaha]: "#f59e0b",
  [InstrumentType.Ijara]: "#3b82f6",
  [InstrumentType.Musharakah]: "#10b981",
  [InstrumentType.CommodityMurabaha]: "#94a3b8"
};
const INSTRUMENT_LABELS = {
  [InstrumentType.Sukuk]: "Sukuk",
  [InstrumentType.Murabaha]: "Murabaha",
  [InstrumentType.Ijara]: "Ijara",
  [InstrumentType.Musharakah]: "Musharakah",
  [InstrumentType.CommodityMurabaha]: "Commodity Murabaha"
};
const TABS = [
  "Overview",
  "Sensitivity Analysis",
  "What-If Scenarios",
  "Corpus Preservation",
  "Instrument Breakdown",
  "Historical Comparison",
  "Breakeven Analysis"
];
const SAMPLE_WAQFS_FALLBACK = [
  {
    id: BigInt(1),
    name: "Al-Noor Education Waqf",
    waqfType: WaqfType.Business,
    corpusAmount: BigInt(5e8),
    currency: Currency.USD
  },
  {
    id: BigInt(6),
    name: "Al-Barakah Family Heritage Waqf",
    waqfType: WaqfType.Family,
    corpusAmount: BigInt(25e5),
    currency: Currency.USD
  },
  {
    id: BigInt(7),
    name: "Ummah Clean Water Joint Waqf",
    waqfType: WaqfType.Joint,
    corpusAmount: BigInt(75e4),
    currency: Currency.USD
  }
];
function formatUSD(value) {
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
  if (value >= 1e3) return `$${(value / 1e3).toFixed(0)}K`;
  return `$${value.toFixed(0)}`;
}
function formatBigint(val) {
  return Number(val);
}
function getScenarioLabel(scenario) {
  if ("Conservative" in scenario) return "Conservative";
  if ("Moderate" in scenario) return "Moderate";
  return "Aggressive";
}
function getWaqfTypeLabel(waqfType) {
  switch (waqfType) {
    case WaqfType.Personal:
      return "Personal";
    case WaqfType.Business:
      return "Business";
    case WaqfType.Family:
      return "Family";
    case WaqfType.Joint:
      return "Joint";
    default:
      return "Waqf";
  }
}
function getWaqfTypeColor(waqfType) {
  switch (waqfType) {
    case WaqfType.Personal:
      return "text-sky-600 bg-sky-50 border-sky-200";
    case WaqfType.Business:
      return "text-blue-600 bg-blue-50 border-blue-200";
    case WaqfType.Family:
      return "text-purple-600 bg-purple-50 border-purple-200";
    case WaqfType.Joint:
      return "text-amber-600 bg-amber-50 border-amber-200";
    default:
      return "text-primary bg-primary/5 border-primary/20";
  }
}
function getWaqfTypeIcon(waqfType) {
  switch (waqfType) {
    case WaqfType.Personal:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3" });
    case WaqfType.Business:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-3 w-3" });
    case WaqfType.Family:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3 w-3" });
    case WaqfType.Joint:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-3 w-3" });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-3 w-3" });
  }
}
function GeometricHeader({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-xl bg-card border border-border px-6 py-8 mb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        className: "absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "pattern",
            {
              id: "geo-hdr",
              x: "0",
              y: "0",
              width: "60",
              height: "60",
              patternUnits: "userSpaceOnUse",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "polygon",
                  {
                    points: "30,5 55,15 55,45 30,55 5,45 5,15",
                    fill: "none",
                    stroke: "#16a34a",
                    strokeWidth: "0.8"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "polygon",
                  {
                    points: "30,12 48,20 48,40 30,48 12,40 12,20",
                    fill: "none",
                    stroke: "#f59e0b",
                    strokeWidth: "0.5"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "30", cy: "30", r: "4", fill: "#16a34a" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100%", height: "100%", fill: "url(#geo-hdr)" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary/60 via-accent/80 to-primary/60 rounded-l-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children })
  ] });
}
function WaqfSelector({ selectedId, onSelect }) {
  const { data: backendWaqfs, isLoading } = useMyWaqfs();
  const waqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs.map((w) => ({
    id: w.id,
    name: w.name,
    waqfType: w.waqfType,
    corpusAmount: w.corpusAmount,
    currency: w.currency
  })) : SAMPLE_WAQFS_FALLBACK;
  const selected = waqfs.find((w) => w.id === selectedId) ?? waqfs[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded-xl border border-border bg-muted/30 px-4 py-3",
      "data-ocid": "waqf-selector-panel",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-8 rounded-full bg-gradient-to-b from-primary to-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-semibold", children: "Viewing Forecast For" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold text-foreground", children: "Select Waqf" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: selectedId.toString(),
            onValueChange: (v) => onSelect(BigInt(v)),
            disabled: waqfs.length <= 1,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "bg-card border-border/80 h-10 font-medium",
                  "data-ocid": "waqf-selector-trigger",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: waqfs.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectItem,
                {
                  value: w.id.toString(),
                  "data-ocid": `waqf-option-${w.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-2 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-medium", children: w.name }) })
                },
                w.id.toString()
              )) })
            ]
          }
        ) }),
        selected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: `text-[10px] flex items-center gap-1 ${getWaqfTypeColor(selected.waqfType)}`,
              children: [
                getWaqfTypeIcon(selected.waqfType),
                getWaqfTypeLabel(selected.waqfType)
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right hidden sm:block", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Corpus" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold text-primary", children: formatUSD(Number(selected.corpusAmount)) })
          ] })
        ] })
      ] })
    }
  );
}
function ForecastTooltip({
  active,
  payload,
  label
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-lg px-4 py-3 min-w-[160px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-foreground mb-2", children: [
      "Year ",
      label
    ] }),
    payload.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between gap-4 mb-1",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-2.5 h-2.5 rounded-full",
                style: { background: e.color }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: e.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: formatUSD(e.value) })
        ]
      },
      e.name
    ))
  ] });
}
function ScenarioCard({
  title,
  icon,
  color,
  borderClass,
  bgClass,
  annualPct,
  yr10Value,
  yr20Value,
  description,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: `card-elevated border-2 ${borderClass} overflow-hidden`,
          "data-ocid": `scenario-card-${title.toLowerCase()}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full", style: { background: color } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 pt-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-lg p-2 ${bgClass}`, style: { color }, children: icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-base", children: title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: description })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 pb-5 space-y-3", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-28" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Avg. Annual Yield" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-display text-3xl font-bold",
                    style: { color },
                    children: [
                      annualPct.toFixed(2),
                      "%"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 pt-1", children: [
                ["Year 10", yr10Value],
                ["Year 20", yr20Value]
              ].map(([label, val]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-lg bg-muted/50 border border-border p-2.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wide text-muted-foreground mb-1 font-medium", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: formatUSD(Number(val)) })
                  ]
                },
                String(label)
              )) })
            ] }) })
          ]
        }
      )
    }
  );
}
function OverviewTab({ waqfId }) {
  const { data: forecast, isLoading } = useWaqfForecast(waqfId);
  const chartData = forecast ? forecast.dataPoints.map((pt) => ({
    year: Number(pt.year),
    Conservative: formatBigint(pt.conservativeYield),
    Moderate: formatBigint(pt.moderateYield),
    Aggressive: formatBigint(pt.aggressiveYield)
  })) : [];
  const yr10 = forecast == null ? void 0 : forecast.dataPoints[9];
  const yr20 = forecast == null ? void 0 : forecast.dataPoints[19];
  const generatedAt = forecast ? formatDistanceToNow(new Date(Number(forecast.generatedAt) / 1e6), {
    addSuffix: true
  }) : null;
  const scenarios = [
    {
      title: "Conservative",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4" }),
      color: SCENARIO_COLORS.conservative,
      borderClass: "border-[#16a34a]/40",
      bgClass: "bg-[#16a34a]/10",
      annualPct: (forecast == null ? void 0 : forecast.conservativeAnnualPct) ?? 4.83,
      yr10Value: yr10 ? formatBigint(yr10.conservativeYield) : 0,
      yr20Value: yr20 ? formatBigint(yr20.conservativeYield) : 0,
      description: "Lower-risk allocation. Prioritises capital preservation with steady, predictable returns."
    },
    {
      title: "Moderate",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4" }),
      color: SCENARIO_COLORS.moderate,
      borderClass: "border-[#f59e0b]/40",
      bgClass: "bg-[#f59e0b]/10",
      annualPct: (forecast == null ? void 0 : forecast.moderateAnnualPct) ?? 6.83,
      yr10Value: yr10 ? formatBigint(yr10.moderateYield) : 0,
      yr20Value: yr20 ? formatBigint(yr20.moderateYield) : 0,
      description: "Balanced approach with diversified Shariah-compliant instruments for sustained growth."
    },
    {
      title: "Aggressive",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
      color: SCENARIO_COLORS.aggressive,
      borderClass: "border-[#0d9488]/40",
      bgClass: "bg-[#0d9488]/10",
      annualPct: (forecast == null ? void 0 : forecast.aggressiveAnnualPct) ?? 9.33,
      yr10Value: yr10 ? formatBigint(yr10.aggressiveYield) : 0,
      yr20Value: yr20 ? formatBigint(yr20.aggressiveYield) : 0,
      description: "Higher-yield pursuit via Musharakah ventures and diversified equity-linked instruments."
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-4 w-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-bold text-foreground", children: "Scenario Comparison" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: scenarios.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScenarioCard, { ...s, isLoading })
        },
        s.title
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.35 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "forecast-chart", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-lg", children: "Cumulative Projected Yield — Years 1–25" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Annual yield accrual compounded over the 25-year horizon" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 shrink-0", children: [
              {
                label: "Conservative",
                color: SCENARIO_COLORS.conservative
              },
              { label: "Moderate", color: SCENARIO_COLORS.moderate },
              { label: "Aggressive", color: SCENARIO_COLORS.aggressive }
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-3 h-0.5 rounded-full",
                  style: { background: item.color }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: item.label })
            ] }, item.label)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-2 pb-4", children: [
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-lg" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 300, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              LineChart,
              {
                data: chartData,
                margin: { top: 10, right: 20, left: 10, bottom: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CartesianGrid,
                    {
                      strokeDasharray: "3 3",
                      stroke: "oklch(0.88 0.01 145 / 0.5)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "year",
                      tick: { fontSize: 11, fill: "oklch(0.52 0.03 145)" },
                      tickLine: false,
                      label: {
                        value: "Year",
                        position: "insideBottom",
                        offset: -2,
                        fontSize: 11,
                        fill: "oklch(0.52 0.03 145)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    YAxis,
                    {
                      tickFormatter: formatUSD,
                      tick: { fontSize: 11, fill: "oklch(0.52 0.03 145)" },
                      tickLine: false,
                      axisLine: false,
                      width: 70
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(ForecastTooltip, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ReferenceLine,
                    {
                      x: 10,
                      stroke: "oklch(0.52 0.14 145 / 0.3)",
                      strokeDasharray: "4 3",
                      label: {
                        value: "Y10",
                        position: "top",
                        fontSize: 10,
                        fill: "oklch(0.52 0.14 145)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ReferenceLine,
                    {
                      x: 20,
                      stroke: "oklch(0.76 0.18 85 / 0.4)",
                      strokeDasharray: "4 3",
                      label: {
                        value: "Y20",
                        position: "top",
                        fontSize: 10,
                        fill: "oklch(0.76 0.18 85)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Line,
                    {
                      type: "monotone",
                      dataKey: "Conservative",
                      stroke: SCENARIO_COLORS.conservative,
                      strokeWidth: 2.5,
                      dot: false,
                      activeDot: { r: 5, fill: SCENARIO_COLORS.conservative }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Line,
                    {
                      type: "monotone",
                      dataKey: "Moderate",
                      stroke: SCENARIO_COLORS.moderate,
                      strokeWidth: 2.5,
                      dot: false,
                      activeDot: { r: 5, fill: SCENARIO_COLORS.moderate }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Line,
                    {
                      type: "monotone",
                      dataKey: "Aggressive",
                      stroke: SCENARIO_COLORS.aggressive,
                      strokeWidth: 2.5,
                      dot: false,
                      activeDot: { r: 5, fill: SCENARIO_COLORS.aggressive }
                    }
                  )
                ]
              }
            ) }),
            generatedAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground text-right mt-2 pr-1", children: [
              "Forecast generated ",
              generatedAt
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-bold text-foreground", children: "Year 10 Snapshot" })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full rounded-xl" }) : yr10 && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
        [
          "Conservative",
          formatBigint(yr10.conservativeYield),
          SCENARIO_COLORS.conservative,
          "bg-primary/5 border-primary/20"
        ],
        [
          "Moderate",
          formatBigint(yr10.moderateYield),
          SCENARIO_COLORS.moderate,
          "bg-accent/5 border-accent/20"
        ],
        [
          "Aggressive",
          formatBigint(yr10.aggressiveYield),
          SCENARIO_COLORS.aggressive,
          "bg-[#0d9488]/5 border-[#0d9488]/20"
        ]
      ].map(([label, val, color, cls]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `text-center rounded-lg border py-3 px-2 ${cls}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-1", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-display font-bold text-lg",
                style: { color },
                children: formatUSD(val)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: "Year 10 yield" })
          ]
        },
        label
      )) }) }) })
    ] })
  ] });
}
function SensitivityTab({ waqfId }) {
  const [selectedInstrument, setSelectedInstrument] = reactExports.useState(
    InstrumentType.Sukuk
  );
  const { data: results, isLoading } = useGetSensitivityAnalysis(
    waqfId,
    selectedInstrument
  );
  const DELTAS = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];
  function getCellBg(impact) {
    if (impact > 30) return "#15803d";
    if (impact > 15) return "#16a34a";
    if (impact > 5) return "#4ade80";
    if (impact > 0) return "#bbf7d0";
    if (impact === 0) return "#e2e8f0";
    if (impact > -5) return "#fecaca";
    if (impact > -15) return "#f87171";
    if (impact > -30) return "#ef4444";
    return "#dc2626";
  }
  const textColor = (impact) => Math.abs(impact) < 6 ? "#1e293b" : "#ffffff";
  const byDelta = /* @__PURE__ */ new Map();
  if (results) {
    for (const r of results) {
      byDelta.set(r.yieldDelta, r);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Sensitivity Analysis" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "How yield changes affect 10-year corpus impact by instrument" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-64", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "instrument-select",
            className: "text-xs text-muted-foreground mb-1 block",
            children: "Select Instrument"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: selectedInstrument,
            onValueChange: (v) => setSelectedInstrument(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "instrument-select",
                  "data-ocid": "sensitivity-instrument-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(InstrumentType).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: INSTRUMENT_LABELS[t] }, t)) })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm text-muted-foreground font-medium", children: [
        "Corpus Impact at Year 10 — ",
        INSTRUMENT_LABELS[selectedInstrument]
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pb-6", children: [
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs border-collapse", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 pr-4 text-muted-foreground font-semibold w-28", children: "Yield Delta" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-2 px-2 text-muted-foreground font-semibold", children: "Corpus Impact ($)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-2 pl-4 text-muted-foreground font-semibold", children: "Corpus Impact (%)" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: DELTAS.map((delta) => {
            const row = byDelta.get(delta);
            const impact = (row == null ? void 0 : row.corpusImpact10yr) ?? 0;
            const impactPct = (row == null ? void 0 : row.corpusImpactPct) ?? 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border/50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-4 font-mono text-foreground font-semibold", children: delta > 0 ? `+${delta}%` : `${delta}%` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "sensitivity-cell h-8 rounded-sm px-3",
                  style: {
                    background: getCellBg(impactPct),
                    color: textColor(impactPct)
                  },
                  "data-ocid": `sensitivity-cell-${delta}`,
                  children: [
                    formatUSD(Math.abs(impact)),
                    impact < 0 ? " loss" : ""
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  className: "py-2 pl-4 text-center font-mono font-bold",
                  style: {
                    color: impactPct >= 0 ? SCENARIO_COLORS.conservative : "#ef4444"
                  },
                  children: [
                    impactPct >= 0 ? "+" : "",
                    impactPct.toFixed(2),
                    "%"
                  ]
                }
              )
            ] }, delta);
          }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-4", children: "Green cells indicate positive corpus growth; red indicates erosion. Each row represents a ±% shift in instrument yield assumption." })
      ] })
    ] })
  ] });
}
function WhatIfTab({ waqfId }) {
  const { data: agg } = useAggregateForecast();
  const waqfIdStr = waqfId.toString();
  const { data: scenarios, isLoading } = useListWhatIfScenarios(waqfIdStr);
  const createMutation = useCreateWhatIfScenario();
  const deleteMutation = useDeleteWhatIfScenario();
  const [scenarioName, setScenarioName] = reactExports.useState("");
  const [assumptions, setAssumptions] = reactExports.useState({
    [InstrumentType.Sukuk]: { cons: "5.0", mod: "7.0", agg: "9.5" },
    [InstrumentType.Murabaha]: { cons: "4.5", mod: "6.5", agg: "9.0" },
    [InstrumentType.Ijara]: { cons: "4.8", mod: "6.8", agg: "9.2" },
    [InstrumentType.Musharakah]: { cons: "5.5", mod: "8.0", agg: "11.5" },
    [InstrumentType.CommodityMurabaha]: { cons: "4.2", mod: "6.0", agg: "8.5" }
  });
  function handleSave() {
    if (!scenarioName.trim()) return;
    const customAssumptions = Object.entries(
      assumptions
    ).map(([inst, vals]) => ({
      instrumentType: inst,
      conservativeYieldPct: Number.parseFloat(vals.cons) || 0,
      moderateYieldPct: Number.parseFloat(vals.mod) || 0,
      aggressiveYieldPct: Number.parseFloat(vals.agg) || 0
    }));
    createMutation.mutate({
      waqfId: waqfIdStr,
      name: scenarioName,
      customAssumptions
    });
    setScenarioName("");
  }
  const firstScenario = scenarios == null ? void 0 : scenarios[0];
  const chartData = firstScenario ? firstScenario.forecast.dataPoints.map((pt, i) => ({
    year: Number(pt.year),
    "Custom Scenario": formatBigint(pt.moderateYield),
    Moderate: (agg == null ? void 0 : agg.dataPoints[i]) ? formatBigint(agg.dataPoints[i].moderateYield) : 0,
    Conservative: (agg == null ? void 0 : agg.dataPoints[i]) ? formatBigint(agg.dataPoints[i].conservativeYield) : 0,
    Aggressive: (agg == null ? void 0 : agg.dataPoints[i]) ? formatBigint(agg.dataPoints[i].aggressiveYield) : 0
  })) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "What-If Scenario Builder" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Create custom yield assumption scenarios and compare against base projections" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "New Scenario" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "scenario-name",
              className: "text-xs text-muted-foreground mb-1 block",
              children: "Scenario Name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "scenario-name",
              value: scenarioName,
              onChange: (e) => setScenarioName(e.target.value),
              placeholder: "e.g. High Sukuk Allocation",
              "data-ocid": "whatif-name-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 pr-4 text-muted-foreground font-semibold", children: "Instrument" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-center py-2 px-2 text-muted-foreground font-semibold",
                style: { color: SCENARIO_COLORS.conservative },
                children: "Conservative %"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-center py-2 px-2 text-muted-foreground font-semibold",
                style: { color: SCENARIO_COLORS.moderate },
                children: "Moderate %"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-center py-2 px-2 text-muted-foreground font-semibold",
                style: { color: SCENARIO_COLORS.aggressive },
                children: "Aggressive %"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: Object.values(InstrumentType).map((inst) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-4 font-medium text-foreground", children: INSTRUMENT_LABELS[inst] }),
            ["cons", "mod", "agg"].map((key) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  step: "0.1",
                  value: ((_a = assumptions[inst]) == null ? void 0 : _a[key]) ?? "",
                  onChange: (e) => setAssumptions((prev) => ({
                    ...prev,
                    [inst]: { ...prev[inst], [key]: e.target.value }
                  })),
                  className: "h-7 text-xs text-center",
                  "data-ocid": `whatif-${inst}-${key}`
                }
              ) }, key);
            })
          ] }, inst)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: !scenarioName.trim() || createMutation.isPending,
            className: "mt-2",
            "data-ocid": "whatif-save-btn",
            children: createMutation.isPending ? "Saving…" : "Save Scenario"
          }
        )
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" }) : scenarios && scenarios.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-bold text-foreground", children: "Saved Scenarios" }),
      scenarios.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: s.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            "Created",
            " ",
            formatDistanceToNow(
              new Date(Number(s.createdAt) / 1e6),
              { addSuffix: true }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "destructive",
            size: "sm",
            onClick: () => deleteMutation.mutate(s.id),
            "data-ocid": `whatif-delete-${s.id}`,
            children: "Delete"
          }
        )
      ] }) }, s.id))
    ] }),
    firstScenario && chartData.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm", children: [
        "Scenario Comparison: ",
        firstScenario.name,
        " vs Base"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        LineChart,
        {
          data: chartData,
          margin: { top: 10, right: 16, left: 10, bottom: 0 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CartesianGrid,
              {
                strokeDasharray: "3 3",
                stroke: "oklch(0.88 0.01 145 / 0.5)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              XAxis,
              {
                dataKey: "year",
                tick: { fontSize: 10, fill: "oklch(0.52 0.03 145)" },
                tickLine: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              YAxis,
              {
                tickFormatter: formatUSD,
                tick: { fontSize: 10, fill: "oklch(0.52 0.03 145)" },
                tickLine: false,
                axisLine: false,
                width: 60
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(ForecastTooltip, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Line,
              {
                type: "monotone",
                dataKey: "Custom Scenario",
                stroke: "#7c3aed",
                strokeWidth: 2.5,
                dot: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Line,
              {
                type: "monotone",
                dataKey: "Conservative",
                stroke: SCENARIO_COLORS.conservative,
                strokeWidth: 1.5,
                strokeDasharray: "4 2",
                dot: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Line,
              {
                type: "monotone",
                dataKey: "Moderate",
                stroke: SCENARIO_COLORS.moderate,
                strokeWidth: 1.5,
                strokeDasharray: "4 2",
                dot: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Line,
              {
                type: "monotone",
                dataKey: "Aggressive",
                stroke: SCENARIO_COLORS.aggressive,
                strokeWidth: 1.5,
                strokeDasharray: "4 2",
                dot: false
              }
            )
          ]
        }
      ) }) })
    ] })
  ] });
}
function CorpusPreservationTab({ waqfId }) {
  const { data: metrics, isLoading } = useGetCorpusPreservationMetrics(waqfId);
  const scenarioOrder = ["Conservative", "Moderate", "Aggressive"];
  const sorted = [...metrics ?? []].sort((a, b) => {
    const la = getScenarioLabel(
      a.scenario
    );
    const lb = getScenarioLabel(
      b.scenario
    );
    return scenarioOrder.indexOf(la) - scenarioOrder.indexOf(lb);
  });
  const scenarioBorderColor = {
    Conservative: "border-[#16a34a]/40",
    Moderate: "border-[#f59e0b]/40",
    Aggressive: "border-[#0d9488]/40"
  };
  const scenarioGaugeColor = {
    Conservative: "#16a34a",
    Moderate: "#f59e0b",
    Aggressive: "#0d9488"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Corpus Preservation Confidence" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Probability that the Waqf corpus remains intact across all three scenarios" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-xl" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: sorted.map((metric, idx) => {
      const label = getScenarioLabel(
        metric.scenario
      );
      const gaugeColor = scenarioGaugeColor[label] ?? "#16a34a";
      const borderCls = scenarioBorderColor[label] ?? "border-primary/30";
      const hasHighRisk = metric.erosionRiskPct > 5;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: idx * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: `card-elevated border-2 ${borderCls} overflow-hidden`,
              "data-ocid": `corpus-card-${label.toLowerCase()}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-1.5 w-full",
                    style: { background: gaugeColor }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: label }),
                    hasHighRisk && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-[10px] border-yellow-300 bg-yellow-50 text-[#f59e0b] flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
                      "High Erosion Risk"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Preservation Probability" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground", children: [
                        metric.preservationProbabilityPct.toFixed(1),
                        "%"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "corpus-gauge", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "corpus-gauge-fill text-white text-xs font-bold",
                        style: {
                          width: `${metric.preservationProbabilityPct}%`,
                          background: gaugeColor
                        },
                        "data-ocid": `corpus-gauge-${label.toLowerCase()}`
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 pt-1", children: [
                    ["Initial Corpus", formatUSD(metric.initialCorpus)],
                    ["Min Corpus", formatUSD(metric.minCorpus)],
                    ["Max Corpus", formatUSD(metric.maxCorpus)],
                    [
                      "Erosion Risk",
                      `${metric.erosionRiskPct.toFixed(1)}%`
                    ]
                  ].map(([lbl, val]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-md bg-muted/40 border border-border p-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wide text-muted-foreground mb-0.5", children: lbl }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xs text-foreground", children: val })
                      ]
                    },
                    lbl
                  )) })
                ] })
              ]
            }
          )
        },
        label
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Corpus preservation metrics are computed using Monte Carlo simulation over 10,000 scenario paths per yield assumption set. The Waqf corpus is inviolable under Shariah law — only yield is distributed." })
    ] })
  ] });
}
function InstrumentBreakdownTab({ waqfId }) {
  const { data: breakdown, isLoading } = useGetInstrumentBreakdown(waqfId);
  const chartData = breakdown ? Array.from({ length: 25 }, (_, yr) => {
    const row = { year: yr + 1 };
    for (const b of breakdown) {
      row[INSTRUMENT_LABELS[b.instrument] ?? b.instrument] = b.annualContributions[yr] ?? 0;
    }
    return row;
  }) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Instrument Breakdown" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Annual yield contribution per Shariah-compliant instrument over 25 years" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "Annual Contributions by Instrument (25 Years)" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 pb-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3 mb-4", children: breakdown == null ? void 0 : breakdown.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-3 h-3 rounded-sm",
              style: { background: INSTRUMENT_COLORS[b.instrument] }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: INSTRUMENT_LABELS[b.instrument] })
        ] }, b.instrument)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          BarChart,
          {
            data: chartData,
            margin: { top: 5, right: 16, left: 10, bottom: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  stroke: "oklch(0.88 0.01 145 / 0.5)",
                  vertical: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "year",
                  tick: { fontSize: 10, fill: "oklch(0.52 0.03 145)" },
                  tickLine: false,
                  label: {
                    value: "Year",
                    position: "insideBottom",
                    offset: -2,
                    fontSize: 10,
                    fill: "oklch(0.52 0.03 145)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tickFormatter: formatUSD,
                  tick: { fontSize: 10, fill: "oklch(0.52 0.03 145)" },
                  tickLine: false,
                  axisLine: false,
                  width: 60
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { formatter: (v) => formatUSD(v) }),
              breakdown == null ? void 0 : breakdown.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Bar,
                {
                  dataKey: INSTRUMENT_LABELS[b.instrument] ?? b.instrument,
                  stackId: "a",
                  fill: INSTRUMENT_COLORS[b.instrument]
                },
                b.instrument
              ))
            ]
          }
        ) })
      ] }) })
    ] }),
    !isLoading && breakdown && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "Cumulative Yield Summary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 pr-4 text-muted-foreground font-semibold", children: "Instrument" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 px-4 text-muted-foreground font-semibold", children: "Cumulative Yield" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 pl-4 text-muted-foreground font-semibold", children: "% of Total" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: breakdown.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-t border-border/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 pr-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-2.5 h-2.5 rounded-sm",
                    style: {
                      background: INSTRUMENT_COLORS[b.instrument]
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: INSTRUMENT_LABELS[b.instrument] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-right font-mono font-semibold text-foreground", children: formatUSD(b.cumulativeYield) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 pl-4 text-right font-mono text-primary font-bold", children: [
                b.pctOfTotalYield.toFixed(1),
                "%"
              ] })
            ]
          },
          b.instrument
        )) })
      ] }) }) })
    ] })
  ] });
}
function HistoricalComparisonTab({ waqfId }) {
  const { data: history, isLoading } = useGetHistoricalForecastComparison(waqfId);
  const { data: agg } = useAggregateForecast();
  const chartData = (history == null ? void 0 : history.map((pt) => {
    const yr = Number(pt.year);
    const yIdx = yr - 2015;
    return {
      year: yr,
      Actual: pt.actualYield,
      Conservative: (agg == null ? void 0 : agg.dataPoints[yIdx]) ? formatBigint(agg.dataPoints[yIdx].conservativeYield) : 0,
      Moderate: (agg == null ? void 0 : agg.dataPoints[yIdx]) ? formatBigint(agg.dataPoints[yIdx].moderateYield) : 0,
      Aggressive: (agg == null ? void 0 : agg.dataPoints[yIdx]) ? formatBigint(agg.dataPoints[yIdx].aggressiveYield) : 0,
      variancePct: pt.variancePct
    };
  })) ?? [];
  function HistTooltip({
    active,
    payload,
    label
  }) {
    var _a, _b;
    if (!active || !(payload == null ? void 0 : payload.length)) return null;
    const variance = (_b = (_a = payload[0]) == null ? void 0 : _a.payload) == null ? void 0 : _b.variancePct;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-lg px-4 py-3 min-w-[180px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-foreground mb-2", children: [
        "Year ",
        label
      ] }),
      payload.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between gap-4 mb-1",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-2.5 h-2.5 rounded-full",
                  style: { background: e.color }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: e.name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: formatUSD(e.value) })
          ]
        },
        e.name
      )),
      variance !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "p",
        {
          className: `text-[11px] mt-2 font-semibold ${variance >= 0 ? "text-primary" : "text-destructive"}`,
          children: [
            "Variance vs forecast: ",
            variance >= 0 ? "+" : "",
            variance.toFixed(2),
            "%"
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Historical vs Projected Comparison" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Overlay of actual historical yield against Conservative, Moderate, and Aggressive projections" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "historical-chart", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "10-Year Actual vs Forecast Overlay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: [
          { label: "Actual (Simulated)", color: "#7c3aed", dashed: true },
          {
            label: "Conservative",
            color: SCENARIO_COLORS.conservative,
            dashed: false
          },
          {
            label: "Moderate",
            color: SCENARIO_COLORS.moderate,
            dashed: false
          },
          {
            label: "Aggressive",
            color: SCENARIO_COLORS.aggressive,
            dashed: false
          }
        ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-4 h-0.5 rounded-full",
              style: {
                background: item.color,
                borderBottom: item.dashed ? `2px dashed ${item.color}` : void 0
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: item.label })
        ] }, item.label)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 pb-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          LineChart,
          {
            data: chartData,
            margin: { top: 10, right: 16, left: 10, bottom: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  stroke: "oklch(0.88 0.01 145 / 0.5)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "year",
                  tick: { fontSize: 10, fill: "oklch(0.52 0.03 145)" },
                  tickLine: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tickFormatter: formatUSD,
                  tick: { fontSize: 10, fill: "oklch(0.52 0.03 145)" },
                  tickLine: false,
                  axisLine: false,
                  width: 65
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(HistTooltip, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Line,
                {
                  type: "monotone",
                  dataKey: "Actual",
                  stroke: "#7c3aed",
                  strokeWidth: 2.5,
                  strokeDasharray: "6 3",
                  dot: { r: 3, fill: "#7c3aed" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Line,
                {
                  type: "monotone",
                  dataKey: "Conservative",
                  stroke: SCENARIO_COLORS.conservative,
                  strokeWidth: 1.5,
                  dot: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Line,
                {
                  type: "monotone",
                  dataKey: "Moderate",
                  stroke: SCENARIO_COLORS.moderate,
                  strokeWidth: 1.5,
                  dot: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Line,
                {
                  type: "monotone",
                  dataKey: "Aggressive",
                  stroke: SCENARIO_COLORS.aggressive,
                  strokeWidth: 1.5,
                  dot: false
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center mt-3", children: "* Actual yield data is based on simulated historical performance. Real actuals will replace this data post-deployment." })
      ] }) })
    ] }),
    !isLoading && history && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "Year-by-Year Variance" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 pr-4 text-muted-foreground font-semibold", children: "Year" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 px-4 text-muted-foreground font-semibold", children: "Actual Yield" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 px-4 text-muted-foreground font-semibold", children: "Forecasted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 pl-4 text-muted-foreground font-semibold", children: "Variance" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: history.map((pt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-t border-border/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-4 font-medium text-foreground", children: Number(pt.year) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-4 text-right font-mono text-foreground", children: formatUSD(pt.actualYield) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-4 text-right font-mono text-muted-foreground", children: formatUSD(pt.forecastedYield) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  className: `py-2 pl-4 text-right font-mono font-bold ${pt.variancePct >= 0 ? "text-primary" : "text-destructive"}`,
                  children: [
                    pt.variancePct >= 0 ? "+" : "",
                    pt.variancePct.toFixed(2),
                    "%"
                  ]
                }
              )
            ]
          },
          Number(pt.year)
        )) })
      ] }) }) })
    ] })
  ] });
}
function BreakevenTab({ waqfId }) {
  const [opCost, setOpCost] = reactExports.useState("85000");
  const [beneDist, setBeneDist] = reactExports.useState("240000");
  const [calculate, setCalculate] = reactExports.useState(true);
  const { data: result, isLoading } = useCalculateBreakevenYield(
    waqfId,
    Number.parseFloat(opCost) || 0,
    Number.parseFloat(beneDist) || 0,
    calculate
  );
  const totalNeed = (Number.parseFloat(opCost) || 0) + (Number.parseFloat(beneDist) || 0);
  function getRecommendation() {
    if (!result) return "";
    if (result.gapToConservativePct > 0)
      return `Conservative scenario covers operational needs with a ${result.gapToConservativePct.toFixed(2)}% margin — fully Shariah-compliant and low-risk.`;
    if (result.gapToModeratePct > 0)
      return `Moderate scenario covers operational needs with a ${result.gapToModeratePct.toFixed(2)}% margin. Conservative scenario falls short by ${Math.abs(result.gapToConservativePct).toFixed(2)}%.`;
    if (result.gapToAggressivePct > 0)
      return `Only the Aggressive scenario covers operational needs (${result.gapToAggressivePct.toFixed(2)}% margin). Consider reducing distributions or increasing corpus.`;
    return "No scenario covers the current operational cost + distribution requirement. Immediate corpus review recommended.";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Breakeven Analysis" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Calculate the minimum yield required to cover all Waqf obligations" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm", children: "Annual Cost Inputs" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "op-cost",
                className: "text-xs text-muted-foreground mb-1 block",
                children: "Annual Operational Cost ($)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "op-cost",
                type: "number",
                value: opCost,
                onChange: (e) => {
                  setOpCost(e.target.value);
                  setCalculate(false);
                },
                placeholder: "85000",
                "data-ocid": "breakeven-op-cost"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "bene-dist",
                className: "text-xs text-muted-foreground mb-1 block",
                children: "Annual Beneficiary Distributions ($)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "bene-dist",
                type: "number",
                value: beneDist,
                onChange: (e) => {
                  setBeneDist(e.target.value);
                  setCalculate(false);
                },
                placeholder: "240000",
                "data-ocid": "breakeven-bene-dist"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => setCalculate(true),
              disabled: isLoading,
              "data-ocid": "breakeven-calculate-btn",
              children: isLoading ? "Calculating…" : "Calculate Breakeven"
            }
          ),
          totalNeed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Total annual need:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: formatUSD(totalNeed) })
          ] })
        ] })
      ] })
    ] }),
    result && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        className: "space-y-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "card-elevated",
                "data-ocid": "breakeven-yield-required",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Required Breakeven Yield" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-3xl font-bold text-foreground", children: [
                    result.breakevenYieldPct.toFixed(2),
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "per annum to cover all obligations" })
                ] })
              }
            ),
            [
              ["vs Conservative", result.gapToConservativePct],
              ["vs Moderate", result.gapToModeratePct],
              ["vs Aggressive", result.gapToAggressivePct]
            ].map(([label, gap]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": `breakeven-gap-${label.replace("vs ", "").toLowerCase()}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `breakeven-gap ${gap >= 0 ? "surplus" : "gap"} h-full`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wide mb-1 opacity-70", children: label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-display", children: [
                        gap >= 0 ? "+" : "",
                        gap.toFixed(2),
                        "%"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] mt-1 opacity-70", children: gap >= 0 ? "Surplus margin" : "Shortfall margin" })
                    ]
                  }
                )
              },
              label
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Shariah Board Recommendation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: getRecommendation() })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function ForecastPage() {
  var _a;
  const [activeTab, setActiveTab] = reactExports.useState("Overview");
  const [isExporting, setIsExporting] = reactExports.useState(false);
  const [selectedWaqfId, setSelectedWaqfId] = reactExports.useState(BigInt(1));
  const { data: backendWaqfs, isLoading: waqfsLoading } = useMyWaqfs();
  const waqfs = backendWaqfs && backendWaqfs.length > 0 ? backendWaqfs.map((w) => ({
    id: w.id,
    name: w.name,
    waqfType: w.waqfType,
    corpusAmount: w.corpusAmount,
    currency: w.currency
  })) : SAMPLE_WAQFS_FALLBACK;
  const firstWaqfId = (_a = waqfs[0]) == null ? void 0 : _a.id;
  reactExports.useEffect(() => {
    if (firstWaqfId !== void 0) {
      setSelectedWaqfId(firstWaqfId);
    }
  }, [firstWaqfId]);
  const selectedWaqf = waqfs.find((w) => w.id === selectedWaqfId) ?? waqfs[0];
  const selectedWaqfName = (selectedWaqf == null ? void 0 : selectedWaqf.name) ?? "Waqf Forecast";
  const { data: selectedForecast } = useWaqfForecast(selectedWaqfId);
  const { data: sensitivity } = useGetSensitivityAnalysis(
    selectedWaqfId,
    InstrumentType.Sukuk
  );
  const { data: whatIfScenarios } = useListWhatIfScenarios(
    selectedWaqfId.toString()
  );
  const { data: corpusPreservation } = useGetCorpusPreservationMetrics(selectedWaqfId);
  const { data: instrumentBreakdown } = useGetInstrumentBreakdown(selectedWaqfId);
  const { data: historicalComparison } = useGetHistoricalForecastComparison(selectedWaqfId);
  const { data: breakevenResult } = useCalculateBreakevenYield(
    selectedWaqfId,
    85e3,
    24e4,
    true
  );
  function buildExportData() {
    return {
      aggregate: void 0,
      waqfForecast: selectedForecast ?? SAMPLE_WAQF_FORECASTS[0],
      sensitivity: sensitivity ?? SAMPLE_SENSITIVITY,
      whatIfScenarios: whatIfScenarios ?? SAMPLE_WHAT_IF_SCENARIOS,
      corpusPreservation: corpusPreservation ?? SAMPLE_CORPUS_PRESERVATION,
      instrumentBreakdown: instrumentBreakdown ?? SAMPLE_INSTRUMENT_BREAKDOWN,
      historicalComparison: historicalComparison ?? SAMPLE_HISTORICAL_COMPARISON,
      breakeven: breakevenResult ? [breakevenResult] : [SAMPLE_BREAKEVEN_RESULT],
      waqfNames: { [selectedWaqfId.toString()]: selectedWaqfName }
    };
  }
  async function handleExportPDF() {
    setIsExporting(true);
    try {
      await generateForecastPDF(
        "individual",
        buildExportData(),
        selectedWaqfName
      );
      ue.success("Report downloaded successfully");
    } catch {
      ue.error("Export failed. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }
  function handleExportCSV() {
    setIsExporting(true);
    try {
      generateForecastCSV("individual", buildExportData(), selectedWaqfName);
      ue.success("Report downloaded successfully");
    } catch {
      ue.error("Export failed. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Yield Forecast",
      subtitle: "Forward-looking projections for your Waqf portfolio across Conservative, Moderate, and Aggressive scenarios",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GeometricHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-1", children: "25-Year Yield Projections" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xl", children: "Projections computed using Shariah-compliant instrument yield assumptions across your active Waqf corpus. All figures are indicative and subject to market conditions." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:items-end gap-3 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Active Waqfs" }),
                waqfsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-8" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground", children: waqfs.length })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2",
                "data-ocid": "export-report-group",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      onClick: handleExportPDF,
                      disabled: isExporting,
                      className: "bg-[#16a34a] hover:bg-[#15803d] text-white text-xs gap-1.5",
                      "data-ocid": "export-pdf-btn",
                      children: [
                        isExporting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileDown, { className: "h-3.5 w-3.5" }),
                        "Export PDF"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      onClick: handleExportCSV,
                      disabled: isExporting,
                      className: "text-xs gap-1.5 border-[#f59e0b] text-[#16a34a] hover:bg-amber-50",
                      "data-ocid": "export-csv-btn",
                      children: [
                        isExporting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                        "Export CSV"
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WaqfSelector,
          {
            selectedId: selectedWaqfId,
            onSelect: setSelectedWaqfId
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "nav",
          {
            className: "forecast-tab-nav",
            "aria-label": "Forecast analysis tabs",
            "data-ocid": "forecast-tab-nav",
            children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === tab,
                className: "forecast-tab-button whitespace-nowrap",
                onClick: () => setActiveTab(tab),
                "data-ocid": `forecast-tab-${tab.toLowerCase().replace(/\s+/g, "-")}`,
                children: tab
              },
              tab
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "forecast-tab-panel", role: "tabpanel", children: [
          activeTab === "Overview" && /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewTab, { waqfId: selectedWaqfId }),
          activeTab === "Sensitivity Analysis" && /* @__PURE__ */ jsxRuntimeExports.jsx(SensitivityTab, { waqfId: selectedWaqfId }),
          activeTab === "What-If Scenarios" && /* @__PURE__ */ jsxRuntimeExports.jsx(WhatIfTab, { waqfId: selectedWaqfId }),
          activeTab === "Corpus Preservation" && /* @__PURE__ */ jsxRuntimeExports.jsx(CorpusPreservationTab, { waqfId: selectedWaqfId }),
          activeTab === "Instrument Breakdown" && /* @__PURE__ */ jsxRuntimeExports.jsx(InstrumentBreakdownTab, { waqfId: selectedWaqfId }),
          activeTab === "Historical Comparison" && /* @__PURE__ */ jsxRuntimeExports.jsx(HistoricalComparisonTab, { waqfId: selectedWaqfId }),
          activeTab === "Breakeven Analysis" && /* @__PURE__ */ jsxRuntimeExports.jsx(BreakevenTab, { waqfId: selectedWaqfId })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "geometric-divider", "aria-hidden": "true" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3 arabesque-border",
            "data-ocid": "forecast-shariah-note",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Shariah-Compliant Projections" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "All yield forecasts are derived exclusively from Shariah-compliant instruments — Sukuk, Murabaha Receivables, Ijara-Based Assets, Musharakah Ventures, and Commodity Murabaha. The Waqf corpus remains inviolable; only accrued yield is projected for distribution. Assumptions are reviewed periodically by the Shariah Board." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center pb-2", children: "Projections are indicative only and do not constitute financial advice. Past performance does not guarantee future results. All figures are subject to Shariah Board review and final confirmation by the Fund Administrator." })
      ] })
    }
  );
}
export {
  ForecastPage as default
};
