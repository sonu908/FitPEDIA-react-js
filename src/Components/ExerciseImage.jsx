import PropTypes from "prop-types";

// Most exercises have a start and a peak pose. The second one fades in and out
// over the first to show the movement. Holds and stretches have one pose.
function ExerciseImage({ images, name, className = "" }) {
  const [start, peak] = images;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={`/exercises/${start}`}
        alt={name}
        width="512"
        height="512"
        className="w-full h-auto"
        loading="lazy"
      />
      {peak && (
        <img
          src={`/exercises/${peak}`}
          alt=""
          width="512"
          height="512"
          className="exercise-peak absolute inset-0 w-full h-full"
          loading="lazy"
        />
      )}
    </div>
  );
}

ExerciseImage.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default ExerciseImage;
