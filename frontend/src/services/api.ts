import axios from "axios";

export const api = axios.create({
  // Altere para o domínio que você configurou no Herd
  baseURL: "http://backend.test/api/v1/"
});
