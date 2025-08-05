import axios from "axios";
import { useEffect, useState } from "react";
import StarshipList from "./components/StarshipList/StarshipList";
import StarshipSearch from "./components/StarshipSearch/StarshipSearch";
import "./App.css";

const App = () => {
  const [starships, setStarships] = useState([]);
  const [displayedStarships, setDisplayedStarships] = useState([])
  

  const getData = async () => {
    try {
      const data = await axios.get("https://swapi.info/api/starships");
      console.log("data is", data);
      setStarships(data.data);
      setDisplayedStarships(data.data)
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <h1>Hello Starships!</h1>
      <StarshipSearch displayedStarships={displayedStarships} setDisplayedStarships={setDisplayedStarships} />
      <StarshipList starships={displayedStarships} />
    </>
  );
};

export default App;
