export const errorHelper = (error: any) => {
  return Array.isArray(error.response?.data?.message)
    ? error.response?.data?.message?.join(",")
    : error.response?.data?.message;
};
