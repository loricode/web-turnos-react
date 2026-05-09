import { httpClient } from "../bootstrap/bootstrap";

export const getListTurnService = () => {
    return httpClient.get<any>("shift/list");
}


export const attendUserService = () => {
    return httpClient.post<any>("shift/next");
}