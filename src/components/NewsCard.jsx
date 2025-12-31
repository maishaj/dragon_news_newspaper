import React from 'react';
import { FaStar, FaEye } from "react-icons/fa";
import { Link } from 'react-router';

const NewsCard = ({news}) => {
    const {
    id,
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

    return (
        <div className="card bg-base-100 shadow-xl w-11/12 mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-base-200">
        <img
          src={author.img}
          alt={author.name}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <h2 className="font-semibold">{author.name}</h2>
          <p className="text-sm text-gray-500">
            {new Date(news.author.published_date).toDateString()}
          </p>
        </div>
        <button className="btn btn-ghost btn-sm">🔖</button>
        <button className="btn btn-ghost btn-sm">🔗</button>
      </div>

       {/* Image */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-60 object-cover"
        />
      </figure>

      {/* Body */}
      <div className="card-body">
        <h2 className="card-title text-lg">{title}</h2>

        <p className="text-gray-600">
          {details.length > 180 ? details.slice(0, 180) + "..." : details}
          <Link to={`/news-details/${id}`} className="text-secondary font-medium cursor-pointer ml-1">
            Read More
          </Link>
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="badge badge-outline badge-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4">
          {/* Rating */}
          <div className="flex items-center gap-1 text-orange-400">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < rating.number ? "" : "text-gray-300"}
              />
            ))}
            <span className="text-gray-600 ml-2">
              {rating.number}.0
              </span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-2 text-gray-600">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;