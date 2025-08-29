export async function asyncHello(): Promise<string> {
    return await new Promise((resolve) => setTimeout(() => resolve("Hello async"), 2000));
}