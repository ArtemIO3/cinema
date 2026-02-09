import './Pets.css';

export function Pets(props ) {
  return (
    <div id="main">
      <h2>{props.name}</h2>
      <p>{props.breed}</p>
      <p>{props.age}</p>
      <img src={props.photo}/>
    </div>
  );
}

export function PetsList() {
  return (
    <div id="pets_container">
      <Pets name="Buddy" breed="Golden Retriever" age="3" photo="Golden Retriever.jpg" />
      <Pets name="Luna" breed="Persian Cat" age="2" photo="Persian Cat.jpg" />
      <Pets name="Charlie" breed="Beagle" age="4" photo="Beagle.jpg" />
    </div>
  );
} 
