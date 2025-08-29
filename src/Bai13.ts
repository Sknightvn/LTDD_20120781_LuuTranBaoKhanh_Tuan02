import { rejectAfterOneSecond } from "./Bai3";

export async function handleError(): Promise<void> {
    try {
        await rejectAfterOneSecond();
    } catch (error) {
        console.error("Error occurred:", error);
    }
}