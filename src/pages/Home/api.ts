import { get } from "../../api/httpClient";

const HO_SO_BASE = "/business/api/v1/ho-so";

export const getHoSoById = (id: string) => {
  return get(`${HO_SO_BASE}/${id}`);
};
