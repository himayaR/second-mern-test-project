import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [items, setItems] = useState([]);

  const API = "http://localhost:5000";

  const addItem = async () => {
    await axios.post(`${API}/add`, { name, price });
    getItems();
  };

  const getItems = async () => {
    const res = await axios.get(`${API}/items`);
    setItems(res.data);
  };

  const deleteItem = async (id) => {
    await axios.delete(`${API}/delete/${id}`);
    getItems();
  };

  useEffect(() => {
    getItems();
  }, []);

  return (
    <div>
      <h1>Item Manager</h1>
      <input 
      placeholder="Name"
      onChange={(e) => setName(e.target.value)} />
      <input 
      placeholder="Price" 
      onChange={(e) => setPrice(e.target.value)} type="number" />
      <button onClick={addItem}>Add</button>

      <ul>
        {items.map((item) => (
          <li key={item._id}>
            {item.name}
              - ${item.price}
            <button onClick={() => deleteItem(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;