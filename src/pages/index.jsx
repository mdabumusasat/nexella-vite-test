import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/home1/Banner";
import About from "../section/home1/About";
import Mission from "../section/home1/Mission";
import Service from "../section/home1/Service";
import ChooseUs from "../section/home1/ChooseUs";
import Process from "../section/home1/Process";
import Work from "../section/home1/Work";
import Marquee from "../section/home1/Marquee";
import Testimonial from "../section/home1/Testimonial";
import Teams from "../section/home1/Teams";
import Contact from "../section/home1/Contact";
import News from "../section/home1/News";


function Home1() {
    return (
        <>
        <div className="page-wrapper">
            <Layout>
                <Banner />
                <About />
                <Mission />
                <Service />
                <ChooseUs />
                <Process />
                <Work />
                <Marquee />
                <Testimonial />
                <Teams />
                <Contact />
                <News />
            </Layout>
        </div>
        </>
    );
}
export default Home1;