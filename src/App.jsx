import React, { useEffect, useState } from "react";
import { GetNewsData } from "./service/news.service";

const App = () => {
  const [fetch, setFetch] = useState(null);
  useEffect(() => {
    (async () => {
      const data = await GetNewsData("news");
      setFetch(data);
    })();
  }, []);
  return <div>{fetch && <>{JSON.stringify(fetch)}</>}</div>;
};

export default App;
