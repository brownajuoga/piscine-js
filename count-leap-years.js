function countLeapYears(date) {
    const targetYear = date.getFullYear();
    const previousYear = targetYear - 1;

    if (previousYear < 1) {
        return 0;
    }

    const by4 = Math.floor(previousYear / 4);
    const by100 = Math.floor(previousYear / 100);
    const by400 = Math.floor(previousYear / 400);

    return by4 - by100 + by400;
}
