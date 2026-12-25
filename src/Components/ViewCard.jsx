import { Link, useParams } from "react-router-dom";
import Nav from "./Nav";
import axios from "axios";

import { loadExercises } from "../utilities/Search";
import { useEffect, useState } from "react";
import Foods from "./Foods";
import CountdownTimer from "./CountdownTimer";
import ExerciseImage from "./ExerciseImage";

function ViewCard() {
  const [exerciseData, setExerciseData] = useState(null);

  const [message, setMessage] = useState("");

  const [recipie, setRecipie] = useState("");

  const { id } = useParams();

  const Recipieoptions = async () => {
    const options = {
      method: "GET",
      url: "https://low-carb-recipes.p.rapidapi.com/random",
      headers: {
        "X-RapidAPI-Key": "5b821c9e2bmshb7349e5d97c26bfp1c19c6jsnb1ea2846c101",
        "X-RapidAPI-Host": "low-carb-recipes.p.rapidapi.com",
      },
    };

    try {
      const response = await axios.request(options);
      const result = response.data;
      setTimeout(() => {
        setRecipie(result);
      }, 1500);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    let active = true;

    setExerciseData(null);
    setMessage("");
    loadExercises()
      .then((exercises) => {
        if (!active) return;
        const exercise = exercises.find((workout) => workout.id === id);
        if (exercise) {
          setExerciseData(exercise);
        } else {
          setMessage("Exercise not found.");
        }
      })
      .catch((error) => {
        console.error(error);
        if (active) setMessage("Could not load this exercise. Please try again.");
      });
    Recipieoptions();

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <div className="p-3 h-full">
      <Nav />
      {exerciseData ? (
        <div className=" mt-8">
          <section className="flex flex-col gap-6 lg:flex-row p-4">
            <div className="col lg:w-1/2 flex justify-center items-start">
              <ExerciseImage
                images={exerciseData.images}
                name={exerciseData.name}
                className="w-[500px] rounded-2xl border-2 border-solid border-red-700"
              />
            </div>

            <div className="col lg:w-1/2 bg-transparent float-left flex-col justify-evenly">
              <h1 className="text-red-700 text-4xl">{exerciseData.name}</h1>
              <h1> Equipment : {exerciseData.equipment} </h1>
              <div className="mt-4 p-3">
                <p>target</p>
                <div className="flex flex-wrap gap-4">
                <button className="h-[40px] p-2 min-w-[150px] text-white tracking-widest rounded-xl bg-gradient-to-r from-red-700 to-red-400">
                  {" "}
                  {exerciseData.target}{" "}
                </button>
                <button className="h-[40px] p-2 w-[150px] text-white tracking-widest rounded-xl bg-gradient-to-r from-red-700 to-red-400">
                  {exerciseData.bodyPart}
                </button>
                </div>
              </div>{" "}
              <ol className="lg:w-3/4 p-3 pl-8 mt-4 list-decimal">
                {exerciseData.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
              <CountdownTimer/>
            </div>
          </section>
          {recipie ? (
            <Foods recipie={recipie} />
          ) : (
            <div>
              
            </div>
          )}{" "}
        </div>
      ) : (
        <div className="absolute top-24 left-0 right-0 bottom-0 flex flex-col items-center bg-transparent justify-center">
          {message ? (
            <p className="text-2xl tracking-widest text-center">
              {message}{" "}
              <Link to="/" className="text-red-700 underline">
                Back to search
              </Link>
            </p>
          ) : (
            <span className="loading loading-ring loading-lg"></span>
          )}
        </div>
      )}
    </div>
  );
}

export default ViewCard;
