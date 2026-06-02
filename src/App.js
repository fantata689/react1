// import './App.css';

// Upper Camel Case - Class개념!
// 함수명 == 컴포넌트 이름을 지정!
function Header(props){
  console.log(props);
  return (
      <header>
        <h1>
          <a href="/">{props.title}</a>
        </h1>
      </header>
  );
}
// Article 컴포넌트!
function Article(props){
  const objects = props.data;
  const elements = [];
  for(let i = 0; i < objects.length; i++){
    elements.push(
        <div>
          <b>{objects[i].no}:</b>
          <span>{objects[i].text}</span>
        </div>
    );
  }

  return (
      <article>
        <h2>Welcome</h2>
        {elements}
      </article>
  );
}

function Nav(props){
  const texts = props.data.split('/'); // "html/css/js"
  // ["html", "css", "js"]

  const liElements = [];
  for(let i = 0; i < texts.length; i++){
    const link = `/read/${i}`;
    liElements.push(
        <li><a href={link}>{texts[i]}</a></li>
    );
  }


  return (
      <nav>
        <ol>
          {props.data.split('/').map( text => <li><a href="#">{text}</a></li>)}
        </ol>
      </nav>
  );
}

function App() {
  const objects = [
    {
      no: 1,
      text: 'Hello, 1!',
    },
    {
      no: 2,
      text: 'Hello, 2!',
    },
    {
      no: 3,
      text: 'Hello, 3!',
    },
    {
      no: 4,
      text: 'Hello, 4!',
    },
    {
      no: 5,
      text: 'Hello, 5!',
    },
  ]

  return (
      <div>
        <Header title="나의 첫 페이지1^-^" />
        <Header title="나의 첫 페이지2^-^" />
        <Header title="나의 첫 페이지3^-^" />
        <Nav data="html/css/js" />
        <Article data={objects} />
      </div>
  );
}

export default App;
