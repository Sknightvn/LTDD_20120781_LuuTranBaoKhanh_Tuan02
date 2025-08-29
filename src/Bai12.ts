import { simulateTask } from "./Bai5";

export async function runTask(): Promise<void> {
    const result = await simulateTask(2000);
    console.log(result);
}