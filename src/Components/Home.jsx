import { useEffect, useRef, useState } from "react";
import Nav from "./Nav";
import { loadExercises, searchExercises } from "../utilities/Search";
import CardsExer from "./CardsExer";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Banner from "./Banner";
import HomeTWO from "../assets/HomeTWO.jpg";

function Home() {
  const [input, setInput] = useState("");

  const [bodyparts, setBodyparts] = useState([]);

  const [searchResults, setSearchResults] = useState([]);

  const [message, setMessage] = useState("");

  const resultsRef = useRef(null);

  const [CurrentPage, setCurrentPage] = useState(1);

  const ResultsPerpage = 9;

  const indexOfLastPage = CurrentPage * ResultsPerpage;
  const IndexOffirstPage = indexOfLastPage - ResultsPerpage;

  const CurrentExercise = searchResults.slice(
    IndexOffirstPage,
    indexOfLastPage
  );

  const paginate = (e, value) => {
    setCurrentPage(value);
  };

  const search = async (text) => {
    try {
      const found = searchExercises(await loadExercises(), text);
      setSearchResults(found);
      setCurrentPage(1);
      setMessage(found.length ? "" : `No exercises found for "${text}"`);
    } catch (error) {
      console.error(error);
      setSearchResults([]);
      setMessage("Could not load exercises. Please try again.");
    }
  };

  // Scroll once the new results are on the page
  useEffect(() => {
    if (searchResults.length) {
      resultsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [searchResults, CurrentPage]);

  useEffect(() => {
    // Quick search buttons: equipment used by at least 4 exercises, most used first
    loadExercises()
      .then((exercises) => {
        const counts = {};
        exercises.forEach(({ equipment }) => {
          counts[equipment] = (counts[equipment] || 0) + 1;
        });
        setBodyparts(
          Object.keys(counts)
            .filter((equipment) => counts[equipment] >= 4)
            .sort((a, b) => counts[b] - counts[a])
        );
      })
      .catch((error) => {
        console.error(error);
        setMessage("Could not load exercises. Please try again.");
      });
  }, []);

  return (
    <div className="p-4 lg:p-7">
      <Nav />
      <Banner />
      <section className="lg:grid">
        <img src={HomeTWO} alt="" className="mt-4 lg:mt-9 rounded-xl w-full lg:[grid-area:1/1]" />
        <section className="relative lg:[grid-area:1/1] bg-transparent">
          <div className="lg:w-2/4 bg-transparent">
            <p className="text-base lg:text-xl mt-4 lg:mt-6 tracking-widest">
              Discover a wide range of equipment options designed to target
              specific muscle groups effectively.{" "}
              <span className=" text-red-700">
                From dumbbells and barbells for overall strength to resistance
                bands for isolated muscle activation,{" "}
              </span>{" "}
              our equipment selection caters to diverse workout preferences
            </p>
            <p className="mt-6 text-xl text-red-700 tracking-widest">
              Kickstart with these :{" "}
            </p>
            <div className=" bg-transparent lg:max-w-[70%] ">
                {Array.isArray(bodyparts)
                  ? bodyparts.map((bodypart, index) => (
                      <button
                        onClick={() => {
                          setInput(bodypart);
                          search(bodypart);
                        }}
                        className="btn btn-outline h-10 min-h-0 px-3 m-1 lg:h-12 lg:px-4 lg:m-3 bg-transparent tracking-widest hover:bg-red-700 hover:text-white"
                        key={index}
                      >
                        {bodypart}
                      </button>
                    ))
                  : null}
            </div>
          </div>
        </section>
      </section>

      <section>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            search(input);
          }}
        >
          <p className="text-center text-xl lg:text-2xl tracking-widest mt-8 lg:mt-14">
            search for
            <span className=" text-red-700 ">
              {" "}
              equipment, target-muscle, workout-type
            </span>{" "}
          </p>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value.toLocaleLowerCase())}
            placeholder="Search text"
            className="w-full bg-black border border-red-700 p-4 rounded-xl mt-6"
          />
          <div className=" text-center">
            <button
              type="submit"
              className="h-[40px] p-2 mt-4 w-[150px] text-white tracking-widest rounded-xl bg-gradient-to-r from-red-700 to-red-400"
            >
              Search
            </button>
          </div>
        </form>
      </section>
      {message && (
        <p className="text-center text-2xl tracking-widest mt-14">{message}</p>
      )}
      <div
        ref={resultsRef}
        className="grid grid-cols-2 md:grid-cols-3 gap-x-3 lg:gap-x-4 scroll-mt-4 animate-fade-up animate-once animate-ease-in-out"
      >
        {CurrentExercise.map((result) => (
          <CardsExer key={result.id} result={result} />
        ))}
      </div>
      <Stack spacing={2} alignItems="center" className="flex mt-8">
        {searchResults.length > 9 && (
          <Pagination
            color="primary"
            siblingCount={0}
            sx={{
              "& .MuiPaginationItem-root": { color: "white" },
              "& .MuiPaginationItem-root.Mui-selected": {
                backgroundColor: "#b91c1c",
              },
              // App.css paints every element black, which hid the page numbers
              "& .MuiTouchRipple-root": { backgroundColor: "transparent" },
            }}
            count={Math.ceil(searchResults.length / ResultsPerpage)}
            page={CurrentPage}
            onChange={paginate}
          />
        )}
      </Stack>
    </div>
  );
}

export default Home;
