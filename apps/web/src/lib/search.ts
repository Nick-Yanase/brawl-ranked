/** Só letras e números: "mrp" encontra "MR. P" e "8bit" encontra "8-BIT" */
export const searchKey = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

export const matchesSearch = (name: string, search: string) =>
  searchKey(name).includes(searchKey(search));
