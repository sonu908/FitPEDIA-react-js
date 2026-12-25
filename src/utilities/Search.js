// Exercise data and images ship with the app (public/exercises.json and
// public/exercises/), so there is no API key, quota or endpoint to break.
let request;

export const loadExercises = () => {
  request ??= fetch("/exercises.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Could not load exercises (${response.status})`);
      }
      return response.json();
    })
    .catch((error) => {
      request = undefined; // allow a retry
      throw error;
    });

  return request;
};

export const searchExercises = (exercises, text) => {
  const query = text.trim().toLowerCase();

  return exercises.filter((workout) =>
    ["name", "bodyPart", "equipment", "target", "category"].some((field) =>
      workout[field].toLowerCase().includes(query)
    )
  );
};
