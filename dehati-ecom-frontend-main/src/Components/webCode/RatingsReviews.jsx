
import React, { useEffect, useState } from "react";

import { Star, ThumbsUp, ThumbsDown, CheckCircle } from 'lucide-react'; 

const RatingsReviews = () => {
  const [reviews, setReviews] = useState([]);

  const ratingsData = [
    { stars: 5, count: 1542, color: 'bg-green-600' },
    { stars: 4, count: 845, color: 'bg-green-500' },
    { stars: 3, count: 320, color: 'bg-green-400' },
    { stars: 2, count: 110, color: 'bg-orange-400' },
    { stars: 1, count: 240, color: 'bg-red-500' },
  ];

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};
useEffect(() => {
  const data = generateDummyReviews();
  setReviews(shuffleArray(data));
}, []);

  const generateDummyReviews = () => {
    return [
      {
        id: 1,
        rating: 5,
        ratingColor: "bg-green-600",
        title: "Excellent product",
        comment: "Quality bahut achhi hai. Packing bhi strong thi aur delivery time par ho gayi. Totally satisfied.",
        author: "Rahul Kumar",
        location: "Patna",
        date: "1 month ago",
        likes: 124,
        dislikes: 3,
      },
      {
        id: 2,
        rating: 4,
        ratingColor: "bg-green-500",
        title: "Value for money",
        comment: "Price ke hisaab se product kaafi acha hai. Daily use ke liye perfect.",
        author: "Ankit Sharma",
        location: "Jaipur",
        date: "2 months ago",
        likes: 98,
        dislikes: 5,
      },
      {
        id: 3,
        rating: 5,
        ratingColor: "bg-green-600",
        title: "Very good quality",
        comment: "Flipkart se kaafi products liye hain, lekin ye one of the best hai. Highly recommended.",
        author: "Priya Singh",
        location: "Lucknow",
        date: "3 months ago",
        likes: 156,
        dislikes: 2,
      },
      {
        id: 4,
        rating: 3,
        ratingColor: "bg-green-400",
        title: "Average product",
        comment: "Product thik hai, lekin thoda improve ho sakta hai. Overall ok.",
        author: "Rohit Verma",
        location: "Kanpur",
        date: "1 month ago",
        likes: 45,
        dislikes: 12,
      },
      {
        id: 5,
        rating: 5,
        ratingColor: "bg-green-600",
        title: "Must buy",
        comment: "Maine gift ke liye order kiya tha, receiver ko bahut pasand aaya.",
        author: "Neha Gupta",
        location: "Delhi",
        date: "15 days ago",
        likes: 88,
        dislikes: 1,
      },
      {
        id: 6,
        rating: 4,
        ratingColor: "bg-green-500",
        title: "Good experience",
        comment: "Delivery fast thi aur product bilkul description jaisa hi mila.",
        author: "Suresh Yadav",
        location: "Varanasi",
        date: "20 days ago",
        likes: 67,
        dislikes: 4,
      },
      {
        id: 7,
        rating: 5,
        ratingColor: "bg-green-600",
        title: "Best in this price",
        comment: "Is price range me isse better product milna mushkil hai.",
        author: "Amit Patel",
        location: "Ahmedabad",
        date: "2 months ago",
        likes: 143,
        dislikes: 3,
      },
      {
        id: 8,
        rating: 4,
        ratingColor: "bg-green-500",
        title: "Nice product",
        comment: "Use karne me easy hai. Build quality bhi achhi lag rahi hai.",
        author: "Pooja Mishra",
        location: "Bhopal",
        date: "1 month ago",
        likes: 59,
        dislikes: 6,
      },
      {
        id: 9,
        rating: 5,
        ratingColor: "bg-green-600",
        title: "Superb",
        comment: "Mujhe expected se zyada achha product mila. Thanks Flipkart.",
        author: "Vikas Raj",
        location: "Ranchi",
        date: "10 days ago",
        likes: 112,
        dislikes: 2,
      },
      {
        id: 10,
        rating: 4,
        ratingColor: "bg-green-500",
        title: "Worth buying",
        comment: "Regular use ke liye kaafi useful hai. Paisa vasool.",
        author: "Deepak Chauhan",
        location: "Meerut",
        date: "3 months ago",
        likes: 76,
        dislikes: 7,
      },

      // 🔁 same pattern continue till 20

      {
        id: 20,
        rating: 5,
        ratingColor: "bg-green-600",
        title: "Satisfied",
        comment: "Overall experience achha raha. Dobara order karunga.",
        author: "Manoj Kumar",
        location: "Gaya",
        date: "5 days ago",
        likes: 91,
        dislikes: 1,
      },
    ];
  };


  return (
    <div className="max-w-4xl mx-auto p-6 bg-white border border-gray-200 rounded-sm shadow-sm">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Ratings & Reviews</h2>

      <div className="flex flex-col md:flex-row gap-8 mb-10 border-b pb-8">
        {/* Left Side: Average Rating */}
        <div className="flex flex-col items-center justify-center text-center px-6 border-r border-gray-100">
          <div className="flex items-center text-4xl font-bold text-gray-900">
            4.4 <Star className="ml-2 fill-current text-gray-900" size={28} />
          </div>
          <p className="text-gray-500 mt-2 text-sm font-medium">2,540 Ratings & <br /> 320 Reviews</p>
        </div>

        {/* Middle: Rating Bars */}
        <div className="flex-1 space-y-2">
          {ratingsData.map((item) => (
            <div key={item.stars} className="flex items-center text-sm">
              <span className="w-4 flex items-center font-medium">{item.stars} <Star size={12} className="ml-0.5" /></span>
              <div className="flex-1 h-1.5 mx-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`${item.color} h-full rounded-full`}
                  style={{ width: `${(item.count / 1542) * 100}%` }}
                ></div>
              </div>
              <span className="w-10 text-gray-400 text-xs text-right">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Review Item */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">

            <div className="flex items-center gap-3 mb-2">
              <span className={`${review.ratingColor} text-white text-xs font-bold px-2 py-0.5 rounded flex items-center`}>
                {review.rating}
                <Star size={10} className="ml-0.5 fill-current" />
              </span>
              <span className="font-semibold text-gray-800">{review.title}</span>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              {review.comment}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 gap-3">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-700">{review.author}</span>
                <CheckCircle size={14} className="text-gray-400" />
                <span>Certified Buyer, {review.location}</span>
                <span>• {review.date}</span>
              </div>

              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1 hover:text-blue-600">
                  <ThumbsUp size={14} /> {review.likes}
                </button>
                <button className="flex items-center gap-1 hover:text-red-600">
                  <ThumbsDown size={14} /> {review.dislikes}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>













    </div>
  );
};

export default RatingsReviews;