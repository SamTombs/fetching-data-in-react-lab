const StarshipCard = ({ starship }) => {
  return (
    <li>
      <strong>{starship.name}</strong>
      <br />
      Class: {starship.starship_class}
      <br />
      Manufacturer: {starship.manufacturer}
      <br />
      Model: {starship.model}
    </li>
  );
};

export default StarshipCard;
