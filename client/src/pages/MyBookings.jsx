import React, { useEffect, useState } from 'react'
import { dummyBookingData } from '../assets/assets';
import Loading from '../components/loading';
import BlurCircle from '../components/BlurCircle';

const MyBookings = () => {
  const currency = import.meta.env.VITE_CURRENCY
  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoadng] = useState(true);
  const getMyBookings = async () => {
    setBookings(dummyBookingData)
    setIsLoadng(false)
  }
  useEffect(() => {
    getMyBookings()
  }, [])
  return !isLoading ? (
    <div className='relative px-6 md:px-16 lg:px-40 pt-30 md:pt-40 min-h-[80vh]'>
      <BlurCircle top="100px" left='100px' />
      <div>
        <BlurCircle bottom="0" left='600px' />
      </div>
      <h1 className='text-lg font-semibold mb-4'>MY Bookings</h1>
      {bookings.map((item, index) => (
        <div key={index} className='flex flex-col md:flex-row justify-between bg-primary-8 border border-primary-20 rounded-lg mt-3 p-2 max-w-2xl'>
          <div className='flex flex-col md:flex-row gap-3'>
            <img src={item.show.movie.poster_path} alt={item.show.movie.title} className='w-28 h-16 md:w-36 md:h-20 object-cover rounded' />
            <div className='flex flex-col text-sm'>
              <p className='text-base font-semibold'>{item.show.movie.title}</p>
              <p className='text-gray-400'>{item.show.movie.runtime} mins</p>
              <p className='text-gray-400 mt-auto'>{new Date(item.show.showDateTime).toLocaleString()}</p>
            </div>
          </div>
          <div className='flex flex-col md:items-end md:text-right justify-between p-4'>
            <div className='flex items-center gap-4'>
              <p className='text-2xl font-semibold mb-3'>{currency}{item.amount}</p>
              {!item.isPaid && <button className='bg-red-500 px-4 py-1.5 mb-3 text-sm rounded-full font-medium cursor-pointer'>Pay Now</button>}
            </div>
            <div className='text-sm'>
            <p><span className='text-gray-400'>Total Tickets:</span>{item.bookedSeats.length}</p>
            <p><span className='text-gray-400'>Seat Number:</span>{item.bookedSeats.join(" ,")}</p>
            </div>
            </div>
        </div>
      ))}
    </div>
  ) : <Loading />
}

export default MyBookings
