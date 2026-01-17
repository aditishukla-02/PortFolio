import React from 'react'
import './works.css';
import Portfolio1 from '../../assets/portfolio-1.png';
import Portfolio1 from '../../assets/portfolio-2.png';
import Portfolio1 from '../../assets/portfolio-3.png';
import Portfolio1 from '../../assets/portfolio-4.png';
import Portfolio1 from '../../assets/portfolio-5.png';
import Portfolio1 from '../../assets/portfolio-6.png';


const Works = () => {
    return (
        <section id="works">

            <h2 className=" workstitle "> My Portfolio</h2>
            <span className=" worksDesc">I take pride in paying attention to the smallest details and making sure that my work is pixel
                perfect. I am excited to bring my skills and experience to help businesses
                achieve their goals and create a strong online presence.</span>



            <div className="worksImgs">
                <img src={portfolio-1} alt="" className="worksImg" />
                <img src={portfolio-2} alt="" className="worksImg" />
                <img src={portfolio-3} alt="" className="worksImg" />
                <img src={portfolio-4} alt="" className="worksImg" />
                <img src={portfolio-5}alt="" className="worksImg" />
                <img src={portfolio-6}alt="" className="worksImg" />
            </div>


        <button className="worksBtn" > See More</button>


        </section>
    )
}

export default Works
