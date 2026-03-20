import axios from "axios";

const apiKey = import.meta.env.VITE_EXCHANGE_RATE_API_KEY 
const api = axios.create({
  baseURL:
    `https://v6.exchangerate-api.com/v6/${apiKey}`,
});

// we need to crate a  get request
export const currencyConverter = (fromCurrency, toCurrency, amount) => {
  return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
};