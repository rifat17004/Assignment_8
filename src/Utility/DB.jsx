import { ToastContainer } from "react-toastify";

const getElementFromDb = () => {
  const appoinmented = localStorage.getItem("appoinment");
  if (appoinmented) {
    const storedAppoinment = JSON.parse(appoinmented);
    return storedAppoinment;
  } else {
    return [];
  }
};

let msg;
const AddToDb = (Id) => {
  const storedData = getElementFromDb();

  if (storedData.includes(Id)) {
    msg = false;
  } else {
    msg = true;
    storedData.push(Id);
    const strData = JSON.stringify(storedData);
    localStorage.setItem("appoinment", strData);
  }
};

const remobeFromDb = (id) => {
  //   console.log(id);
  const storedData = getElementFromDb();
  if (storedData) {
    const update = storedData.filter((a) => a !== id);
    localStorage.setItem("appoinment", JSON.stringify(update));
  }
};

export { getElementFromDb, AddToDb, msg, remobeFromDb };
