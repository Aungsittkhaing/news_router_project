import React, { useEffect } from "react";

const App = () => {
  useEffect(() => {
    (async () => {
      const res = await fetch("http://localhost:9000/news");
      const data = await res.json();
      console.log(data);
    })();
  }, []);
  return <div>App</div>;
};

export default App;
