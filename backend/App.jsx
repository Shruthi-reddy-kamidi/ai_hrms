import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api")
      .then((res) => res.json())
      .then((info) => setData(info.message));
  }, []);

  return <h1>{data}</h1>;
}

export default App;
