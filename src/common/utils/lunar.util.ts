export type LunarDate = {
  day?: number;
  month?: number;
  year?: number;
};

export function toLunar(date: Date | undefined): LunarDate {
  if (!date) return {};
  return {
    day: date.getDate(),
    month: date.getMonth() + 1,
    year: date.getFullYear(),
  };
}
