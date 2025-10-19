export const formatCurrency = (amount: string | number): string => {
  const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(numAmount);
};

export const formatPhoneNumber = (phone: string): string => {
  if (phone.startsWith("+91")) {
    return phone;
  }
  if (phone.length === 10) {
    return `+91${phone}`;
  }
  return phone;
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatDateTime = (date: string): string => {
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getPaymentStatusColor = (status: string) => {
  switch (status) {
    case "paid":
      return "#4CAF50";
    case "pending":
      return "#FF9800";
    case "late":
      return "#F44336";
    default:
      return "#757575";
  }
};

export const calculateProgress = (current: number, total: number): number => {
  return Math.min((current / total) * 100, 100);
};
