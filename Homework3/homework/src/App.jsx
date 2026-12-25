import "./App.css";
import "./componants/Card";
import { Card, Card2, Card3, Card4 } from "./componants/Card";

const Container = () => {
  return (
    <div className="Container">
      <Card />
      <Card2 />
      <Card3 />
    </div>
  );
};

const Container2 = () => {
  return (
    <div className="Container2">
      <Card />
      <Card4 />
      <Card3 />
    </div>
  );
};

const Container3 = () => {
  return (
    <div className="Container3">
      <div className="div1">random1</div>
      <div className="div2">random2</div>
      <div className="div3">random3</div>
      <div className="div4">random4</div>
    </div>
  );
};

const App = () => {
  return (
    <div>
      <Container />
      <Container2 />
      <Container3 />
    </div>
  );
};

export default App;
