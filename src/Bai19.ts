import { fetchUser } from "./Bai18";

export async function fetchUsers(ids: number[]): Promise<{ id: number; name: string}[]>{
    return await Promise.all(ids.map(id => fetchUser(id)));
}