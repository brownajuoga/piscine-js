function matchCron(cronStr, date) {
    const fields = cronStr.split(' ');
    
    const minute = date.getMinutes();
    const hour = date.getHours();
    const dayOfMonth = date.getDate();
    const month = date.getMonth() + 1;
    
    let dayOfWeek = date.getDay();
    if (dayOfWeek === 0) {
        dayOfWeek = 7;
    }

    const dateValues = [minute, hour, dayOfMonth, month, dayOfWeek];

    for (let i = 0; i < 5; i++) {
        if (fields[i] !== '*' && parseInt(fields[i], 10) !== dateValues[i]) {
            return false;
        }
    }

    return true;
}