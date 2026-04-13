import React, { useState } from 'react'; 
import axios from "axios";
import EveryDate from '../EveryDate/EveryDate';
const UserBlok = () => {
  const [listData, setListData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const dete_fn = async () => {
    setIsLoading(true);
    const result = await axios.get("https://dummyjson.com/posts");
    setListData(result.data.posts);
    setIsLoading(false);
  };

  const deleteItem = (id) => {
    setListData(listData.filter((item) => item.id !== id));
  };

  return (
    <div>
      <button onClick={dete_fn}>Получить данные</button>

      {isLoading && <div className="loader"></div>}

      {listData.map((item) => (
        <EveryDate key={item.id} item={item} deleteFn={deleteItem} />
      ))}
    </div>
  );
};
export default UserBlok
