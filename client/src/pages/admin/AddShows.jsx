import React, { useEffect, useState } from 'react'
import { dummyShowsData } from '../../assets/assets';
import Loading from '../../components/loading';
import Title from '../../components/admin/Title';
import { CheckIcon, StarIcon, XIcon } from 'lucide-react';
import KConverter from '../../lib/KConverter';

const AddShows = () => {
  const currency = import.meta.env.VITE_CURRENCY || "₹";
  
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [showPrice, setShowPrice] = useState("");
  const [selectedTimes, setSelectedTimes] = useState([]); // store multiple selected times

  const fetchNowPlayingMovies = async () => {
    setNowPlayingMovies(dummyShowsData);
  };

  useEffect(() => {
    fetchNowPlayingMovies();
  }, []);

  const addDateTime = () => {
    if (dateTimeInput && !selectedTimes.includes(dateTimeInput)) {
      setSelectedTimes([...selectedTimes, dateTimeInput]);
      setDateTimeInput(""); // clear input after adding
    }
  };

  const removeDateTime = (time) => {
    setSelectedTimes(selectedTimes.filter(t => t !== time));
  };

  return nowPlayingMovies.length > 0 ? (
    <>
      <Title text1="Add" text2="Shows" />
      <p className="mt-10 text-lg font-medium">Now Playing Movies</p>
      <div className="overflow-x-auto pb-4">
        <div className="group flex flex-wrap gap-4 mt-4 w-max">
          {nowPlayingMovies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => setSelectedMovie(movie.id)}
              className={`relative max-w-40 cursor-pointer group-hover:not-hover:opacity-40 hover:-translate-y-1 transition duration-300 ${
                selectedMovie === movie.id ? "ring-2 ring-primary" : ""
              }`}
            >
              <div className="relative rounded-lg overflow-hidden">
                <img
                  src={movie.poster_path}
                  alt={movie.title}
                  className="w-full object-cover brightness-90"
                />
                <div className="text-sm flex items-center justify-between p-2 bg-black/70 w-full absolute bottom-0 left-0">
                  <p className="flex items-center gap-1 text-gray-400">
                    <StarIcon className="w-4 h-4 text-red-500 fill-red-500" />
                    {movie.vote_average.toFixed(1)}
                  </p>
                  <p className="text-gray-300">{KConverter(movie.vote_count)} Votes</p>
                </div>
              </div>

              {selectedMovie === movie.id && (
                <div className="absolute top-2 right-2 flex items-center justify-center bg-red-500 h-6 w-6 rounded">
                  <CheckIcon className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
              )}
              <p className='font-medium truncate'>{movie.title}</p>
              <p className='text-gray-400 text-sm'>{movie.release_date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Show Price */}
      <div className='mt-8'>
        <label className='block text-sm font-medium mb-2'>Show Price</label>
        <div className="inline-flex items-center gap-2 border border-gray-600 px-3 py-2 rounded-md ">
          <p className='text-gray-400 text-sm'>{currency}</p>
          <input 
            min={0} 
            type='number' 
            value={showPrice} 
            onChange={(e)=> setShowPrice(e.target.value)} 
            placeholder='Enter show Price' 
            className='outline-none bg-transparent'
          />
        </div>
      </div>

      {/* Date & Time Picker with Button */}
      <div className='mt-6'>
        <label className='block text-sm font-medium mb-2'>Select Date & Time</label>
        <div className="flex items-center gap-2 border border-gray-600 px-2 py-2 rounded-md w-max">
          <input
            type="datetime-local"
            value={dateTimeInput}
            onChange={(e) => setDateTimeInput(e.target.value)}
            className="outline-none bg-transparent w-60"
          />
          <button 
            onClick={addDateTime}
            className="px-4 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition"
          >
            Add Time
          </button>
        </div>

        {/* Display selected times as removable chips */}
        <div className="flex flex-wrap gap-2 mt-2">
          {selectedTimes.map((time, index) => (
            <div key={index} className="flex items-center gap-1 bg-gray-700 text-white px-3 py-1 rounded-full text-sm">
              <p>{new Date(time).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
              <XIcon 
                className="w-4 h-4 cursor-pointer text-red-500" 
                onClick={() => removeDateTime(time)} 
              />
            </div>
          ))}
        </div>
      </div>
      <button className='bg-red-500 text-white px-8 py-2 mt-6 rounded hover:bg-red-600 transition-all cursor-pointer'>Add Show</button>
    </>
  ) : (
    <Loading />
  );
};  

export default AddShows;
