export function validateListing(item) {
  const limits = { title: 80, location: 100, description: 600 };
  for (const [key, max] of Object.entries(limits))
    if (
      typeof item[key] !== "string" ||
      !item[key].trim() ||
      item[key].length > max
    )
      throw Error(`Invalid ${key}`);
  if (!["Lost", "Found"].includes(item.type))
    throw Error("Invalid listing type");
  return item;
}
