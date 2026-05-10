function letterSpaceNumber(text) {
    const regex = /[a-z] \d(?![a-z])/gi;
    const matches = text.match(regex);
    return matches || [];
}