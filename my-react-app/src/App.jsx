import React from "react";


//import css
import './App.css';

function App() {
  return (
    <div>
      <div className="header">
        <h2>Hotel Services</h2>

        {/*navigation bar*/}
        <div className="nav">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </div>
      </div>

      <section>
        <div className="main">
          <div className="top">
            <h2>Our Food Services</h2>
            <p>We offer a variety of food services
              including room service,
              buffet breakfast, and fine dining options.</p>
          </div>

          <div className="container1">
            <div className="warpper">
              <img src="/images/OIPOne.jpg" alt="Image One" />
              <h3>Continental Breakfast</h3>
              <p>A light breakfast
                including pastries, fruits,
                and coffee.</p>
              <div className="button">Buy</div>
            </div>

            <div className="warpper">
              <img src="/images/OIPTwo.jpg" alt="Image Two" />
              <h3>Buffet Lunch</h3>
              <p>A wide selection of
                dishes including salads,
                main courses, and desserts.</p>
              <div className="button">Buy</div>
            </div>

            <div className="warpper">
              <img src="/images/OIPThree.jpg" alt="Image Three" />
              <h3>Gourmet Dinner</h3>
              <p>A multi-course meal
                prepared by our top chefs.</p>
              <div className="button">Buy</div>
            </div>

            <div className="warpper">
              <img src="/images/OIPOne.jpg" alt="Image One" />
              <h3>Continental Breakfast</h3>
              <p>A light breakfast
                including pastries, fruits,
                and coffee.</p>
              <div className="button">Buy</div>
            </div>

            <div className="warpper">
              <img src="/images/OIPTwo.jpg" alt="Image Two" />
              <h3>Buffet Lunch</h3>
              <p>A wide selection of
                dishes including salads,
                main courses, and desserts.</p>
              <div className="button">Buy</div>
            </div>

            <div className="warpper">
              <img src="/images/OIPThree.jpg" alt="Image Three" />
              <h3>Gourmet Dinner</h3>
              <p>A multi-course meal
                prepared by our top chefs.</p>
              <div className="button">Buy</div>
            </div>
          </div>
        </div >
      </section>

      <div className="footer">
        <div className="container">
          <div className="containerInfo">
            <h4>Quick Service</h4>
            <p>Contact us for
              quick room service and
              food delivery.</p>
          </div>
          <div className="containerInfo">
            <h4>Contact Us</h4>
            <p>Email:viewcode163@gmail.com
              Phone:+250798676543
              Address:Kigali-Nyarugenge</p>
          </div>
          <div className="containerInfo">
            <h4>Follow Us</h4>
            <p>Facebook | Twitter | Instagram</p>
          </div>
        </div>
      </div>
    </div>

  )
}

export default App;