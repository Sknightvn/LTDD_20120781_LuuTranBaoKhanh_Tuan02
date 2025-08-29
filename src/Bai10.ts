export const task = (status: boolean): Promise<string> =>
    new Promise((resolve, reject) => {
        setTimeout(() => {
            if(status) {
                resolve("Task completed");
            } else {
                reject("Task failed");
            }
        }, 100);
    });
