const getStorageBook = () => {
  const getItem = localStorage.getItem("bookItem");
  if (getItem) {
    return JSON.parse(getItem);
  } else {
    return [];
  }
};

const setDataToDb = (id) => {
  const bookData = getStorageBook();
  if (bookData.includes(id)) {
    return false; // 👈 already exists
  } else {
    bookData.push(id);
    localStorage.setItem("bookItem", JSON.stringify(bookData));
    return true; // 👈 successfully added
  }
};

export { setDataToDb, getStorageBook };
