import './Films.css';

export function Films(props) {
  return (
    <div id="main">
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      <p>{props.year}</p>
      <p>{props.studio}</p>
      <p>{props.genre}</p>
      <img src={props.img} />
    </div>
  );
};

export function FilmList(props) {
  return (
    <div id="container">
    <Films name ="Avatar: The Way of Water" description="Джеймс Кэмерон" year="2025" studio="20th Century Fox" genre="Фантастика, приключения" img="avatar.jpg" />
    <Films name ="The Batman" description="Мэтт Ривз" year="2022" studio="Warner Bros. Pictures" genre="Супергеройский, боевик, триллер" img="The Batman.jpg" />
    <Films name ="Spider-Man: No Way Home" description="Джон Уоттс" year="2021" studio="Sony Pictures" genre="Супергеройский, приключения, фантастика" img="Spider Man.jpg" />
    </div>
  );
}
