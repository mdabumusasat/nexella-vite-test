import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import About from "../section/home1/About";
import Success from "../section/home3/Success";
import Services from "../section/about/Services";
import Testimonial from "../section/home1/Testimonial";

function AboutUs() {

    return (
        <>
        <div className="page-wrapper">
            <Layout FooterStyle={"three"}>
                <PageTitle pageName="About Us" />
                <About />
                <Success />
                <Services />
                <Testimonial />
            </Layout>
        </div>
        </>
    )
}
export default AboutUs