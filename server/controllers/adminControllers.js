import Booking from "../models/Booking";
import Show from "../models/Show";
import User from "../models/User";
export const isAdmin=async(req,res)=>{
    res.json({success:true,isAdmin:true})

}

export const getDashboardData=async(req,res)=>{
    try{
        const bookings=await Booking.find({isPaid:true});
        const activeshows=await Show.find({showDataTime:{$gte:new Date()}}).populate('movie');
        const tototalUser=await User.countDocuments();
        
    }catch(error){

    }
}