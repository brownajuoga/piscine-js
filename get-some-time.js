function firstDayWeek(week, yearStr) {
    if (week === 1) {
        return `01-01-${yearStr}`;
    }

    const year = parseInt(yearStr, 10);
    const jan1 = new Date(0);
    jan1.setUTCFullYear(year, 0, 1);
    jan1.setUTCHours(0, 0, 0, 0);

    let jan1Day = jan1.getUTCDay();
    if (jan1Day === 0) jan1Day = 7;

    let offsetToFirstMonday = 1 - jan1Day;
    if (offsetToFirstMonday < 0) {
        offsetToFirstMonday += 7;
    }

    const targetDate = new Date(0);
    targetDate.setUTCFullYear(year, 0, 1 + offsetToFirstMonday + (week - 2) * 7);
    targetDate.setUTCHours(0, 0, 0, 0);

    if (targetDate.getUTCFullYear() < year) {
        return `01-01-${yearStr}`;
    }

    const day = String(targetDate.getUTCDate()).padStart(2, '0');
    const month = String(targetDate.getUTCMonth() + 1).padStart(2, '0');
    const outYear = String(targetDate.getUTCFullYear()).padStart(4, '0');

    return `${day}-${month}-${outYear}`;
}