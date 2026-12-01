import React from "react";
import Intro from "../../components/intro/Intro";
import Projects from "../../components/projects/Projects";
import Contact from "../../components/contact/Contact";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import styles from "./Home.module.scss";

const Home = () => {
  return (
    <>
      <div className={styles.top}>
        <Navbar />
        <Intro />
      </div>
      <Projects />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
