import axios from "axios";

export const getCart = async () => {

  const response =
    await axios.get(
      "http://localhost:5000/api/cart"
    );

  return response.data;
};