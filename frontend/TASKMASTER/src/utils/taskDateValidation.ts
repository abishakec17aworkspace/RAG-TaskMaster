
export const getLocalToday = (): string => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const isPastDate = (dateString: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false;
  }

  const selected = new Date(`${dateString}T00:00:00`);
  
  if (Number.isNaN(selected.getTime())) {
    return false;
  }

  // Reject impossible dates such as 2026-02-30.
  const [year, month, day] = dateString.split("-").map(Number);

  if (
    selected.getFullYear() !== year ||
    selected.getMonth() + 1 !== month ||
    selected.getDate() !== day
  ) {
    return false;
  }

  return dateString < getLocalToday();
};
