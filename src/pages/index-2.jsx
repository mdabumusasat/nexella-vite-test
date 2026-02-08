import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/home2/Banner";
import Marquee from "../section/home2/Marquee";
import About from "../section/home2/About";
import Service from "../section/home2/Service";
import ChooseUs from "../section/home2/ChooseUs";
import Work from "../section/home2/Work";
import Process from "../section/home2/Process";
import Teams from "../section/home2/Teams";
import Skill from "../section/home2/Skill";
import Testimonial from "../section/home2/Testimonial";
import Pricing from "../section/home2/Pricing";
import Brand from "../section/home2/Brand";
import News from "../section/home2/News";
import Contact from "../section/home2/Contact";


function Home2() {
    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle={"two"}>
                <Banner />
                <Marquee />
                <About />
                <Service />
                <ChooseUs />
                <Work />
                <Process />
                <Teams />
                <Skill />
                <Testimonial />
                <Pricing />
                <Brand />
                <News />
                <Contact />
            </Layout>
        </div>

        </>
    );
}
export default Home2