import { useEffect, useState } from "react";
import Poppup from "./components/Poppup/Poppup";

const App = () => {
  //   const [title, setTitle] = useState("");

  //   useEffect(function () {
  //     document.title = title ? title : "React apps";
  //   }, []);

  const [poppup, setPoppup] = useState(false);

  const handlePoppup = () => {
    setPoppup((prev) => !prev);
  };

  return (
    <div>
      {/* <input
        onChange={(event) => setTitle(event.target.value)}
        type="text"
        placeholder="TypeSomething"
        value={title}
      /> */}
      <button onClick={handlePoppup}>
        {poppup ? "close Fetch" : "Open Fetch"}
      </button>

      <div>{poppup && <Poppup />}</div>
    </div>
  );
};

export default App;
