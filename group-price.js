const groupPrice = (str) => {
    const regex = /([A-Z]{3}|\$|[\u00A2-\u00A5\u20AC\u00A3\u00A5\u20BD])(\d+)\.(\d{2})/g;
    const results = [];
    let match;
    while ((match = regex.exec(str)) !== null) {
        results.push([match[0], match[2], match[3]]);
    }
    return results;
};