import { useEffect, useState } from "react";
import axios from "axios";
import FitnessCard from "./components/FitnessCard";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [fitnessData, setFitnessData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("fitness");
  const [totalCalories, setTotalCalories] = useState(0);

  const fetchFitnessImages = (searchQuery) => {
    setLoading(true);
    setError(false);

    axios.get("https://api.unsplash.com/search/photos", {
      params: {
        query: searchQuery,
        per_page: 12
      },
      headers: {
        Authorization: "Client-ID bq8NyY7n5Raifn4y_cDr3UfB4JGj2nmdK4e2vLdvSSA"
      }
    })
    .then((response) => {
      const dataWithDetails = response.data.results.map((item) => {
        const calories = Math.floor(Math.random() * 400) + 150;
        return {
          id: item.id,
          image: item.urls.small,
          title: item.alt_description || "Fitness Activity",
          duration: `${Math.floor(Math.random() * 30) + 20} mins`,
          calories: `${calories} kcal`,
          numericCalories: calories
        };
      });
      setFitnessData(dataWithDetails);

      // Calculate total calories
      const total = dataWithDetails.reduce((acc, item) => acc + item.numericCalories, 0);
      setTotalCalories(total);

      setLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setError(true);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchFitnessImages(query);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      fetchFitnessImages(query);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen text-white flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search */}
        <form onSubmit={handleSearch} className="mb-6 flex justify-center">
          <input
            type="text"
            placeholder="Search workouts (e.g., yoga, running)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full sm:w-1/2 px-4 py-2 rounded-l-md text-gray-800 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>

        {/* Calories Summary */}
        {!loading && !error && (
          <div className="text-center text-lg text-green-300 font-semibold mb-4">
            🔥 Total Calories Burned: {totalCalories} kcal
          </div>
        )}

        {/* Status & Grid */}
        {loading && <p className="text-center text-blue-300 animate-pulse text-lg">Loading activities...</p>}
        {error && <p className="text-center text-red-500 font-semibold">⚠️ Failed to fetch data. Try again later.</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mt-6">
          {fitnessData.map((item) => (
            <FitnessCard
              key={item.id}
              image={item.image}
              title={item.title}
              duration={item.duration}
              calories={item.calories}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
