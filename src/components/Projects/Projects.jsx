import React from "react";
import "./Projects.css";
import Card from "../Card/Card";
import hrisImg from "./../../assets/hris_app.webp";
import kpiImg from "./../../assets/kpi_app.webp";
import salesDashboardImg from "./../../assets/SalesDashboard.webp";
import rfmDashboardImg from "./../../assets/Dashboard_Image.webp";
import churnImg from "./../../assets/churn_visualization.jpeg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
const Projects = () => {
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from("#projects-title", {
      y: 100,
      duration: 0.6,
      opacity: 0,
      scrollTrigger: {
        trigger: "#projects-title",
        scroll: "body",
        scrub: 1,
        start: "top 50%",
        end: "top 20%",
      },
    });

    tl.from(".slider >*", {
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#projects-title",
        scroll: "body",
        scrub: 1,
        start: "top 40%",
        end: "top 20%",
      },
    });
  });

  return (
    <div id="projects">
      <h1 id="projects-title">PROJECTS EXPERIENCED</h1>
      <div className="slider">
        <Card title="KPI APP" image={kpiImg} link="/confidential-projects" />
        <Card title="HRIS APP" image={hrisImg} link="/confidential-projects" />
        <Card
          title="SALES PERFORMANCE DASHBOARD"
          image={salesDashboardImg}
          link="https://github.com/zidvision/Sales-Performace-Dashboard"
        />
        <Card
          title="CHURN ANALYSIS"
          image={churnImg}
          link="https://github.com/zidvision/Churn-Analysis"
        />
        <Card
          title="RFM ANALYSIS"
          image={rfmDashboardImg}
          link="https://github.com/zidvision/RFM-Analysis"
        />
      </div>
    </div>
  );
};

export default Projects;
