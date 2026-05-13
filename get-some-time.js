function firstDayWeek(week, yearStr) {
    const year = parseInt(yearStr, 10);
    const jan1 = new Date(Date.UTC(year, 0, 1));
    const jan1Day = jan1.getUTCDay();
    
    let firstMondayOffset = 1 - jan1Day;
    if (firstMondayOffset > 0) {
        firstMondayOffset -= 7;
    }
    
    const targetDate = new Date(Date.UTC(year, 0, 1 + firstMondayOffset + (week - 1) * 7));
    
    if (targetDate.getUTCFullYear() < year) {
        return `01-01-${yearStr}`;
    }
    
    const day = String(targetDate.getUTCDate()).padStart(2, '0');
    const month = String(targetDate.getUTCMonth() + 1).padStart(2, '0');
    
    return `${day}-${month}-${yearStr}`;
}