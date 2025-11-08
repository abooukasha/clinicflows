export const getStatus = (arg: string) => {
  switch (arg?.toLowerCase()) {
    case "active":
      return "success";
    case "pending":
      return "pending";
    case "flagged":
      return "error";
    default:
      return "neutral";
  }
};
