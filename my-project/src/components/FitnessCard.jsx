const FitnessCard = ({ image, title, duration, calories }) => (
  <div className="bg-white text-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 flex flex-col h-full">
    <img
      src={image}
      alt={title}
      className="h-48 w-full object-cover"
    />
    <div className="p-4 flex flex-col flex-grow justify-between">
      <h2 className="text-lg font-bold mb-2 line-clamp-2">{title}</h2>
      <div className="text-sm text-gray-600 space-y-1">
        <p>⏱️ <span className="font-medium">Duration:</span> {duration}</p>
        <p>🔥 <span className="font-medium">Calories:</span> {calories}</p>
      </div>
    </div>
  </div>
);

export default FitnessCard;
