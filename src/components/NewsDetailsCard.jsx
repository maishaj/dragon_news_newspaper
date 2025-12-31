
import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    
    return (
        <div className='space-y-3'>
            <img className='w-full h-[350] object-cover' src={news.image_url} alt="" />
            <h2 className='text-xl font-bold '>{news.title}</h2>
            <p className='text-justify'>{news.details}</p>
            <Link className='btn bg-secondary text-white' to={`/category/${news.category_id}`}>Back to category</Link>
        </div>
    );
};

export default NewsDetailsCard;