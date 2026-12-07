export function getGoldPrice(min = 2600, max = 3000) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
