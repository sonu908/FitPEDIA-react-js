import { useEffect, useState } from "react";
import {
  AiFillPlayCircle,
  AiOutlineReload,
} from "react-icons/ai";

function CountdownTimer() {
  const [countdownValue, setCountdownValue] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        setCountdownValue((prevValue) => Math.max(prevValue - 1, 0));
      }, 1000);
    }

    return () => {
      clearInterval(timer);
    };
  }, [isRunning]);

  useEffect(() => {
    if (countdownValue === 0) setIsRunning(false);
  }, [countdownValue]);

  const handleStart = () => {
    if (countdownValue === 0) setCountdownValue(60);
    setIsRunning(true);
  };



  const reset = () => {
    setCountdownValue(60);
    setIsRunning(false);

  };

  return (
    <div className="text-center border-red-700 border rounded-2xl p-6 w-fit cursor-grab">
     <p className=" tracking-widest">Lets do it !</p>
      <div className="gap-3 text-center flex m-auto">
        <AiFillPlayCircle className="text-6xl sm:text-8xl shrink-0" onClick={handleStart} />
        <div>
        <span className="countdown font-mono text-6xl sm:text-8xl text-red-700">
          <span style={{ "--value": countdownValue }}></span>
        </span>
      </div>        <AiOutlineReload className="text-6xl sm:text-8xl shrink-0" onClick={reset} />
      </div>
    </div>
  );
}

export default CountdownTimer;
