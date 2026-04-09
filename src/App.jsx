import { ColorfulMessage } from "./components/ColorfulMessage";
import { Counter } from "./components/Counter";

export const App = () => {
  return (
    <>
      <h1 style={{ color: "red" }}>こんにちは!</h1>
      <ColorfulMessage color="blue">お元気ですか？</ColorfulMessage>
      <ColorfulMessage color="green">元気です</ColorfulMessage>
      <Counter />
    </>
  );
};
