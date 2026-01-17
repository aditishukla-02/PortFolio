import React from 'react';

import './intro.css';

import bg from '../../assets/image.png';

import { Link } from 'react-scroll';

import btnImg from '../../assets/hireme.png'

const Intro = () => {
    return (
        <section id="intro">
            <div className=" introContent">

                <span className="hello"> hello ,</span>
                <span className="introtext">I am Aditi <span className="introName">Aditi</span> <br />Website designer</span>

                <p className="intropara"> I am a skilled web designer with experience of one year<br/> in creating visually appealing and user friendly Website
       

                </p>
                <link><button className="btn"><img src ={btnImg}alt="Hire Me"/> Hire Me </button></link>

            </div>

            <img src={bg} alt="Profile" className="bg" />

        </section>


    );
}

export default Intro

