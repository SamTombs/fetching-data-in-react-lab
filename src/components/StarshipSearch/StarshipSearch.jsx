import { useState } from "react";

const StarshipSearch = ({ displayedStarships, setDisplayedStarships }) => {
  const [input, setInput] = useState("");

  const handleResults = () => {
    const filteredResults = displayedStarships.filter((ship) => {
      return ship.name.toLowerCase().includes(input.toLowerCase());
    });
    setDisplayedStarships(filteredResults);
    console.log(filteredResults)
  };

  const handleSubmit = (event) => {
    event.preventDefault()
    handleResults();
    setInput("")
    console.log(input)
  };

  return (
    <>
      <input
        type="text"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Search Starships"
      />
      <button onClick={handleSubmit}>Search</button>
    </>
  );
};

export default StarshipSearch;
