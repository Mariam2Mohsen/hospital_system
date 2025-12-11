import React from 'react';
// Assuming these components exist in their respective paths
import Header from '../components/header/Header'; 
import Features from '../components/features/Features';
import Services from '../components/services/Services'; 
import Views from '../components/views/Views'; 
import States from '../components/views/States'; 
import Footer from '../components/footer/Footer';

const Home = () => {
  return (
    <>
      <Header />
      <Features />
      <Services />
      <Views />
      <States />
      <Footer/>
        </>
  );
};

export default Home;


// import React from 'react';
// import Header from '../components/header/Header'; 
// import Features from '../components/features/Features';
// import Services from '../components/services/Services'; 
// import Views from '../components/views/Views'; 
// import States from '../components/views/States'; 

// const Home = () => {
//   return (
//     <>
//       <Header />
//       <Features />
//       <Services />
//       <States />
//       <Views />
//     </>
//   );
// };

// export default Home;