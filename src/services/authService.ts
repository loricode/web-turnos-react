import { httpClient } from "../bootstrap/bootstrap";

export const login = (email: string, password: string) => {
    return httpClient.post<any>(email, password);
}
