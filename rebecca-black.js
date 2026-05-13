function isFriday(date) {
    return date.getDay() === 5;
}

function isWeekend(date) {
    const day = date.getDay();
    return day === 0 || day === 6;
}

function isLeapYear(date) {
    const year = date.getFullYear();
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function isLastDayOfMonth(date) {
    const checkDate = new Date(date.getTime());
    const currentMonth = checkDate.getMonth();
    checkDate.setDate(checkDate.getDate() + 1);
    return checkDate.getMonth() !== currentMonth;
}
