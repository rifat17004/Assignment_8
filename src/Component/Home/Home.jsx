 
import HeroBanner from '../Banner/HeroBanner';
import Doctors from '../Doctors/Doctors';
import {   useLoaderData } from 'react-router';
import Services from '../Services/Services';

const Home = () => {

    const data =  useLoaderData()
   
    
    return (
        <div>
           <HeroBanner/>
           <Doctors  data={data} />
           <Services/>
        </div>
    );
};

export default Home;