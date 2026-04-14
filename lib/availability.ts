export interface TimeSlot {
  start: Date;
  end: Date;
}

export function generateCandidateSlots(startDate: Date, days = 14): TimeSlot[] {
  const slots: TimeSlot[] = [];

  for (let day = 0; day < days; day += 1) {
    const current = new Date(startDate);
    current.setDate(startDate.getDate() + day);

    const weekday = current.getDay();
    if (weekday === 0) {
      continue;
    }

    const startHour = 9;
    const endHour = 17;

    for (let hour = startHour; hour < endHour; hour += 2) {
      const start = new Date(current);
      start.setHours(hour, 0, 0, 0);

      const end = new Date(current);
      end.setHours(hour + 1, 0, 0, 0);

      slots.push({ start, end });
    }
  }

  return slots;
}

export function filterBusySlots(candidateSlots: TimeSlot[], busy: Array<{ start?: string | null; end?: string | null }>) {
  const busyRanges = busy
    .filter((range) => range.start && range.end)
    .map((range) => ({
      start: new Date(range.start as string),
      end: new Date(range.end as string)
    }));

  return candidateSlots.filter((slot) => {
    return !busyRanges.some((range) => slot.start < range.end && slot.end > range.start);
  });
}
