import React from 'react';
import { useLoaderData } from 'react-router';
import SingleBlod from './SingleBlod';

const Blogs = () => {
    const data =  useLoaderData()
    
    return (
        <div className='text-center'>
            <h1 className='text-7xl my-4 bold'>Blogs</h1>
            <p>lets explore sone basic concept which make you a good developer!!!</p>
            <div className='text-justify my-10'>
            {
                data.map(blog=><SingleBlod key={blog.id} blog={blog}></SingleBlod>)
            }
            </div>
        </div>
    );
};

export default Blogs;