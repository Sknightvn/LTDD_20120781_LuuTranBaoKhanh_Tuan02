export function getNumberAfterOneSecond(): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(10);
        }, 1000)
    });
}