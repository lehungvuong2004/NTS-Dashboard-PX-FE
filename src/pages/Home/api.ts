import { getWithAuth } from "../../services";

const HO_SO_BASE = "/business/api/v1/ho-so";

export const getHoSoById = (id: string) => {
  return getWithAuth(`${HO_SO_BASE}/${id}`);
};
