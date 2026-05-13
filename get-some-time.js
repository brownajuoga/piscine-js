function firstDayWeek(week, yearStr) {
    const year = parseInt(yearStr, 10);
    
    if (week === 1) {
        return `01-01-${yearStr}`;
    }

    const jan1 = new Date(year, 0, 1);
    let jan1Day = jan1.getDay();

    let offsetToFirstMonday = 1 - jan1Day;
    if (offsetToFirstMonday < 0) {
        offsetToFirstMonday += 7;
    }

    const firstMonday = new Date(year, 0, 1 + offsetToFirstMonday);
    const targetDate = new Date(firstMonday.getTime() + (week - 2) * 7 * 24 * 60 * 60 * 1000);

    if (targetDate.getFullYear() < year) {
        return `01-01-${yearStr}`;
    }

    const day = String(targetDate.getDate()).padStart(2, '0');
    const month = String(targetDate.getMonth() + 1).padStart(2, '0');
    const yearFormatted = String(targetDate.getFullYear()).padStart(4, '0');

    return `${day}-${month}-${yearFormatted}`;
}