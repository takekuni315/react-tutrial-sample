import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState(0);

  const onClickCountUp = () => {
    setCount(count + 1);
  };

  const onClickReset = () => {
    setCount(0);
  };

  return (
    <>
      <p>現在のカウント: {count}</p>
      <button onClick={onClickCountUp}>+1</button>
      <button onClick={onClickReset}>リセット</button>
    </>
  );
};
