export const toISODate = (date: Date) => date.toISOString().slice(0, 10);

export const formatDate = (dateStr: string) =>
  new Date(dateStr + 'T00:00:00').toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

export const shiftDate = (dateStr: string, delta: number) => {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + delta);
  return toISODate(d);
};

export const getLastNDays = (n: number, endDate: string) => {
  const arr: string[] = [];
  for (let i = n - 1; i >= 0; i--) arr.push(shiftDate(endDate, -i));
  return arr;
};
