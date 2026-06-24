import React from "react";

// ✅ Import all your local image assets here
import img1 from "../../assets/images/resources/why-choose-four-img-1.jpg";
import img2 from "../../assets/images/resources/why-choose-four-img-2.jpg";
import imgShape1 from "../../assets/images/shapes/why-choose-four-img-shape-1.png";
import icon1 from "../../assets/images/icon/why-choose-four-single-icon-1-1.png";
import icon2 from "../../assets/images/icon/why-choose-four-single-icon-1-2.png";
import icon3 from "../../assets/images/icon/why-choose-four-single-icon-1-3.png";
import icon4 from "../../assets/images/icon/why-choose-four-single-icon-1-4.png"; 

const WhyChooseA: React.FC = () => {
  return (
    <section className="why-choose-four">
      <div className="container">
        <div className="row"> 
          <div className="col-xl-6">
            <div
              className="why-choose-four__left"
              data-aos="slide-right"
              data-aos-duration="1200"
              data-aos-delay="300"
            >
              <div className="section-title-two text-left sec-title-animation animation-style2">
                <div className="section-title-two__tagline-box">
                  <div className="section-title-two__tagline-icon-box">
                    <div className="section-title-two__tagline-icon-1"></div>
                    <div className="section-title-two__tagline-icon-2"></div>
                  </div>
                  <span className="section-title-two__tagline">
                    Why Choose Us
                  </span>
                </div>
                <h2 className="section-title-two__title title-animation">
                  Why you should choose us for <br />
                  your <span>digital legal needs.</span>
                </h2>
              </div>

              <p className="why-choose-four__text">
                We provide strategic legal solutions tailored for digital businesses,
                ensuring compliance, protection, and long-term scalability in a rapidly
                evolving online ecosystem.
              </p>

              {/* Images */}
              <div className="why-choose-four__img-box">
                <div className="why-choose-four__img">
                  <img src={img1} alt="Why Choose Us" />
                </div>
                <div className="why-choose-four__img-shape-1 img-bounce">
                  <img src={imgShape1} alt="Decorative Shape" />
                </div>
                <div className="why-choose-four__img-2">
                  <img src={img2} alt="Team Collaboration" />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-xl-6">
            <div className="why-choose-four__right">
              <h2 className="why-choose-four__right-title">
                TRUSTED LEGAL FRAMEWORK
              </h2>

              <div className="row">
                {/* Single Feature */}
                <div
                  className="col-xl-6 col-lg-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration="1200"
                  data-aos-delay="100"
                >
                  <div className="why-choose-four__single">
                    <div className="why-choose-four__icon">
                      <img src={icon1} alt="Analytics Icon" />
                    </div>
                    <h3>Digital Compliance Expertise</h3>
                    <p>
                      We help your business stay compliant with digital regulations, data protection laws, and platform policies.
                    </p>
                  </div>
                </div>

                {/* Single Feature */}
                <div
                  className="col-xl-6 col-lg-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration="1200"
                  data-aos-delay="200"
                >
                  <div className="why-choose-four__single">
                    <div className="why-choose-four__icon">
                      <img src={icon2} alt="Integration Icon" />
                    </div>
                    <h3>Seamless Legal Integration</h3>
                    <p>
                      Our legal solutions are designed to integrate smoothly with your business operations, minimizing disruption.
                    </p>
                  </div>
                </div>

                {/* Single Feature */}
                <div
                  className="col-xl-6 col-lg-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration="1200"
                  data-aos-delay="300"
                >
                  <div className="why-choose-four__single">
                    <div className="why-choose-four__icon">
                      <img src={icon3} alt="Data Icon" />
                    </div>
                    <h3>Risk & Asset Protection</h3>
                    <p>
                      Protect your digital assets, intellectual property, and user data with structured legal frameworks.
                    </p>
                  </div>
                </div>

                {/* Single Feature */}
                <div
                  className="col-xl-6 col-lg-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration="1200"
                  data-aos-delay="400"
                >
                  <div className="why-choose-four__single">
                    <div className="why-choose-four__icon"> 
                      <img src={icon4} alt="Support Icon" />
                    </div>
                    <h3>Ongoing Legal Support</h3>
                    <p>
                      Get continuous legal guidance as your digital business grows and adapts to new challenges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Right Side */}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseA;
