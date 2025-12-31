import React from 'react';
import swimmingImg from '../../assets/swimming.png';
import playgroundImg from '../../assets/playground.png';
import classImg from '../../assets/class.png';

const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h1 className='font-bold mb-5'>QZone</h1>
            <div className='flex flex-col items-center space-y-5'>
                <img src={swimmingImg} alt="" />
                <img src={playgroundImg} alt="" />
                <img src={classImg} alt="" />
            </div>
        </div>
    );
};

export default Qzone;