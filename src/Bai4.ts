export function getRandomNumber(): Promise<number> {
    return new Promise((resolve, reject) => {
        const num = Math.random();
        if (num >= 0) {
            resolve(num);
        } else {
            reject(new Error("Failed to generate number"));
        }
    });
}