const groupPrice = (str) => {
    const regex = /([^\d\s])(\d+)\.(\d{2})/g;
    const results = [];
    let match;
    while ((match = regex.exec(str)) !== null) {
        results.push([match[0], match[2], match[3]]);
    }
    return results;
};