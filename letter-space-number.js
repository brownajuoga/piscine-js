function letterSpaceNumber(text) {
    const regex = /[a-z] \d(?![a-z0-9])/gi;
    const matches = text.match(regex);
    return matches || [];
}