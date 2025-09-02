import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import JobListing from '../components/JobListing';
import Footer from '../components/Footer';

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <JobListing />
            <Footer />
        </>
    );
};

export default Home;