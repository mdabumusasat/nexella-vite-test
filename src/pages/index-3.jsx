import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/home3/Banner";
import About from "../section/home3/About";
import Marquee from "../section/home3/Marquee";
import Service from "../section/home3/Service";
import Success from "../section/home3/Success";
import ChooseUs from "../section/home3/ChooseUs";
import Work from "../section/home3/Work";
import Testimonial from "../section/home3/Testimonial";
import Contact from "../section/home3/Contact";
import Brand from "../section/home3/Brand";
import News from "../section/home3/News";


function Home3() {
    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle={"three"} FooterStyle={"three"}>
                <Banner />
                <About />
                <Marquee />
                <Service />
                <Success />
                <ChooseUs />
                <Marquee />
                <Work />
                <Testimonial />
                <Contact />
                <Brand />
                <News />
            </Layout>
        </div>

        </>
    );
}
export default Home3