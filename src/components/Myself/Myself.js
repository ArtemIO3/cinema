import './Myself.css';

export function Myself(props) {
  return (
    <div id ="main">
      <h2>{props.name} {props.surname}</h2>
      <p>{props.phone}</p>
      <p>{props.email}</p>
      <p>{props.address}</p>
      <p>{props.experience}</p>
       <p> {props.skills}</p>
       <img src={props.photo}/>
    </div>
  );
} 

export function MyselfList(props) {
  return (
    <div id ="container_myself">
    <Myself name = "Artem" surname="Iordan " phone="0987654321" email="artem.iordan@example.com" address="123 Main St, Odesa, Ukrain" experience="2 years in college" skills="JavaScript, React, Node.js" photo="am.jpg"/>
    </div>
  );
}