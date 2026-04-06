import { useState } from "react";

function AddJob() {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    console.log("New Job:", title);
  };

  return (
    <div>
      <h2>Add Job</h2>
      <input onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddJob;