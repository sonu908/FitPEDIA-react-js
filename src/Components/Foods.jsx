import PropTypes from "prop-types";
// import Ingredients from "./Ingredients";
import last from "../assets/last.jpg";
import Footer from "./Footer";

function Foods({ recipie }) {
  // const [Ingredients,setingredients] = useState([])
  // const Ingre = recipie.ingredients
  return (
    <div>
      <img src={last} alt="" className="p-4 " />
      <p className="border-x border-red-700 text-xl lg:text-4xl p-4 lg:p-5">
        {" "}
        Proper{" "}
        <span className="text-red-700">
          nutrition plays a crucial role in supporting muscle growth
        </span>{" "}
        and overall fitness. High-protein dishes that can help support your
        muscle-building goals:
      </p>

      <div className="flex flex-col lg:flex-row mt-4 lg:mt-10 justify-evenly gap-8 lg:gap-16 p-4 lg:p-16 border-x border-red-700">
        <div className="lg:w-2/4">
          <h1 className="text-3xl lg:text-4xl text-red-700">{recipie.name}</h1>
          <p>{recipie.description}</p>
          <div className="lg:w-3/4">
            <h1 className="text-3xl text-red-700 mt-6">Preparation</h1>
            {recipie.steps.map((step, index) => (
              <h3 className="mt-3" key={index}>
                {" "}
                ● {step}
              </h3>
            ))}
          </div>
        </div>
        <div className="lg:w-2/4">
          <p className="text-3xl text-red-700">ingredients</p>
          {recipie.ingredients.map((ingredient, index) => (
            <button
              key={index}
              className="align-top min-h-[44px] lg:min-h-[60px] max-h-[60px] overflow-hidden px-3 lg:px-2 py-2 m-1 lg:m-2 gap-3 lg:w-[100px] text-white rounded-xl bg-gradient-to-r border-red-700 border bg-transparent hover:bg-red-700"
            >
              {ingredient.name}
            </button>
          ))}
          {/* The recipe image host rejects requests that carry a referrer */}
          <img
            key={recipie.image}
            referrerPolicy="no-referrer"
            src={recipie.image}
            className="rounded-2xl max-lg:mt-4 max-lg:w-full max-lg:max-h-[380px] max-lg:object-cover"
            alt={recipie.name}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}

Foods.propTypes = {
  recipie: PropTypes.shape({
    name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    ingredients: PropTypes.arrayOf(
      PropTypes.shape({ name: PropTypes.string.isRequired })
    ).isRequired,
    steps: PropTypes.arrayOf(PropTypes.string).isRequired,
    // name: PropTypes.string.isRequired,
    // name: PropTypes.string.isRequired,
  }).isRequired,
};

export default Foods;
