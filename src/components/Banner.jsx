import React from 'react'
import BannerImg from "/images/banner-img.png"
import { Link } from 'react-router-dom'

function Banner() {
    return (
        <section className="banner">
            <div className="container">
                <div className="banner-wrap">
                    <div className="banner-infos">
                        <p className="banner-subtitle-first">Welcome to GreenShop</p>
                        <h1 className="banner-title">Let’s Make a Better <span>Planet</span></h1>
                        <p className="banner-subtitle-second">We are an online plant shop offering a wide range of cheap and trendy plants. Use <br /> our plants to create an unique Urban Jungle. Order your favorite plants!</p>
                        <Link to="/shop" className="banner-btn">SHOP NOW</Link>
                    </div>

                    <div className="banner-img">
                        <img src={BannerImg} alt="banner img" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Banner