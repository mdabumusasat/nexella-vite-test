import React from "react";
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <ul className="navigation">
          <li className="current dropdown">
          <Link to="#">Home</Link>
          <ul>
              <li><Link to="/">Home Layout 1</Link></li>
              <li><Link to="/index-2">Home Layout 2</Link></li>
              <li><Link to="/index-3">Home Layout 3</Link></li>
              <li><Link to="/index-4">Home Layout 4</Link></li>
          </ul>
          </li>
          <li className="dropdown">
          <Link to="#">Pages</Link>
          <ul>
          <li><Link to="/page-about">About</Link></li>
              <li className="dropdown">
                  <Link to="#">Team</Link>
                  <ul>
                  <li><Link to="/page-team">Team List</Link></li>
                  <li><Link to="/page-team-details">Team Details</Link></li>
                  </ul>
              <div className="dropdown-btn"><i className="fa fa-angle-down"></i></div>
              </li>
              <li className="dropdown">
                <Link to="#">Shop</Link>
                <ul>
                    <li><Link to="/shop-products">Products</Link></li>
                    <li><Link to="/shop-products-sidebar">Products with Sidebar</Link></li>
                    <li><Link to="/shop-product-details">Product Details</Link></li>
                    <li><Link to="/shop-cart">Cart</Link></li>
                    <li><Link to="/shop-checkout">Checkout</Link></li>
                </ul>
              </li>
              <li><Link to="/page-testimonial">Testimonial</Link></li>
              <li><Link to="/page-pricing">Pricing</Link></li>
              <li><Link to="/page-faq">FAQ</Link></li>
              <li><Link to="/page-error">Page 404</Link></li>
          </ul>
          </li>
          <li className="dropdown">
          <Link to="#">Projects</Link>
          <ul>
              <li><Link to="/page-project">Projects</Link></li>
              <li><Link to="/page-project-details">Projects Details</Link></li>
          </ul>
          </li>
          <li className="dropdown">
          <Link to="#">Services</Link>
          <ul>
              <li><Link to="/page-services">Services List</Link></li>
              <li><Link to="/page-service-details">Service Details</Link></li>
          </ul>
          </li>
          <li className="dropdown">
          <Link to="#">News</Link>
          <ul>
              <li><Link to="/page-blog">News Grid</Link></li>
              <li><Link to="/page-blog-details">News Details</Link></li>
          </ul>
          </li>
          <li><Link to="/page-contact">Contact</Link></li>
        </ul>
    );
}

export default Navigation;
