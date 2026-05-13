function firstDayWeek(week, yearStr) {
    const year = parseInt(yearStr, 10);
    const jan1 = new Date(year, 0, 1);
    const jan1Day = jan1.getDay();
    
    let firstMondayOffset = 1 - jan1Day;
    if (firstMondayOffset > 0) {
        firstMondayOffset -= 7;
    }
    
    const targetTime = jan1.getTime() + (firstMondayOffset + (week - 1) * 7) * 24 * 60 * 60 * 1000;
    const targetDate = new Date(targetTime);
    
    if (targetDate.getFullYear() < year) {
        return `01-01-${yearStr}`;
    }
    
    const day = String(targetDate.getDate()).padStart(2, '0');
    const month = String(targetDate.getMonth() + 1).padStart(2, '0');
    
    return `${day}-${month}-${yearStr}`;
}