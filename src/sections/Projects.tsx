"use client";
import darkSaasLandingPage from "@/assets/images/dark-saas-landing-page.png";
import lightSaasLandingPage from "@/assets/images/light-saas-landing-page.png";
import aiStartupLandingPage from "@/assets/images/ai-startup-landing-page.png";
import GoldenLegendsImg from "@/assets/images/goldenLegends.png";
import GoldenLegendsDocImg from "@/assets/images/goldenLegendsDoc.png";
import TCPImg from "@/assets/images/tcp.png";
import PortfolioImg from "@/assets/images/portfolio.png";
import DailyGreenImg from "@/assets/images/dailyGreen.png";
import KeycloakImg from "@/assets/images/keycloak.png";
import LotteryImg from "@/assets/images/lotteryEther.jpg";
import SkyDataLabImg from "@/assets/images/im2.png";
import VeloToulouseImg from "@/assets/images/veloToulouse.png";
import DataTemplateImg from "@/assets/images/dataTemplate.png";
import PlatformAsCodeImg from "@/assets/images/platformAsCode.png";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import CheckCircleIcon from '@/assets/icons/check-circle.svg';
import ArrowUpRightIcon from '@/assets/icons/arrow-up-right.svg';
import grainImage from '@/assets/images/grain.jpg';
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";

const portfolioProjects = [
  {
    company: "Personal project",
    year: "2026",
    title: "VélôToulouse Analytics",
    results: [
      { title: "Bike-share data collected every 5 min" },
      { title: "GCP, BigQuery, dbt and Terraform" },
      { title: "CI/CD with GitHub Actions" },
      { title: "Nao AI agent answering in plain French" },
    ],
    link: "https://youtu.be/L_KLZs3Fppw",
    image: VeloToulouseImg,
  },
  {
    company: "Personal project",
    year: "2026",
    title: "Data Project Template",
    results: [
      { title: "One base for every data project" },
      { title: "GCP, BigQuery, dbt and Terraform" },
      { title: "Each data change tested in isolation" },
      { title: "Already used by three real projects" },
    ],
    link: "https://youtu.be/2XSR4XcQND4",
    image: DataTemplateImg,
  },
  {
    company: "Personal project",
    year: "2026",
    title: "Data Platform as Code",
    results: [
      { title: "One pull request to set up a project" },
      { title: "Terraform, GCP and GitHub Actions" },
      { title: "Changes previewed before they apply" },
      { title: "No Google Cloud key stored" },
    ],
    link: "https://youtu.be/zURPCKpodR8",
    image: PlatformAsCodeImg,
  },
  {
    company: "Personal project",
    year: "2025",
    title: "Sky Data Lab",
    results: [
      { title: "Data Eng project on flight data" },
      { title: "Azure Synapse, SQL and Power BI" },
      { title: "From raw data to insightful KPIs" },
      { title: "Flight punctuality and delay causes"}
    ],
    link: "https://github.com/nicolasjp/SkyDataLab",
    image: SkyDataLabImg,
  },
  {
    company: "University/Personal project",
    year: "2024",
    title: "Ethereum Lottery",
    results: [
      { title: "Decentralised lottery application" },
      { title: "Using Ethereum blockchain" },
      { title: "Solidity, Python, and Ganache" },
    ],
    link: "https://github.com/nicolasjp/EthereumLottery",
    image: LotteryImg,
  },
  {
    company: "Games on Web competition",
    year: "2023/2024",
    title: "Golden Legends",
    results: [
      { title: "Game developed with 2 friends" },
      { title: "We finished 1st in the competition" },
      { title: "Immerses players in the Olympics" },
      { title: "Babylon.js, Blender and Vue.js" },
    ],
    link: "https://golden-legends.github.io/golden-legends/#/",
    image: GoldenLegendsImg,
  },
  {
    company: "Games on Web competition",
    year: "2023/2024",
    title: "Golden Legends documentation",
    results: [
      { title: "Website following our adventure" },
      { title: "Uncover the secrets of our success" },
      { title: "Docusaurus and Markdown" },
    ],
    link: "https://golden-legends.github.io/golden-legends-docs/",
    image: GoldenLegendsDocImg,
  },
  {
    company: "Tennis Club Pibrac",
    year: "2024",
    title: "TCP Teamwear Studio",
    results: [
      { title: "3D web application" },
      { title: "Teamwear for my tennis club" },
      { title: "Assisting the committee" },
    ],
    link: "https://nicolasjp.github.io/TCP-Teamwear-Studio/",
    image: TCPImg,
  },
  {
    company: "Personal project",
    year: "2024",
    title: "3D Portfolio Website",
    results: [
      { title: "My old portfolio in 3D" },
      { title: "Showcasing my projects and skills" },
      { title: "React, Three.js and Blender" },
    ],
    link: "https://nicolasjp.github.io/Portfolio/",
    image: PortfolioImg,
  },
  {
    company: "University/Personal project",
    year: "2023",
    title: "Keycloak RBAC Website",
    results: [
      { title: "Website prototype with RBAC model" },
      { title: "Grade management system" },
      { title: "Node.js, Keycloak and Docker" },
    ],
    link: "https://github.com/nicolasjp/keycloakProject",
    image: KeycloakImg,
  },
  {
    company: "Games on Web competition",
    year: "2022/2023",
    title: "Daily Green",
    results: [
      { title: "Game developed with 2 friends" },
      { title: "We finished 3rd in the competition" },
      { title: "Educates players about ecology" },
      { title: "Babylon.js and Blender" },
    ],
    link: "https://shannorr.github.io/games-on-web-2023/",
    image: DailyGreenImg,
  },
];

// Sticky cards are released by the bottom of the list. If their heights differ,
// the tallest ones leave first and the stack gets out of order, so every card
// takes the height of the tallest one.
const useEqualCardHeights = () => {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const equalize = () => {
      const cards = Array.from(list.children) as HTMLElement[];
      cards.forEach((card) => (card.style.minHeight = ""));
      const tallest = Math.max(...cards.map((card) => card.offsetHeight));
      cards.forEach((card) => (card.style.minHeight = `${tallest}px`));
    };

    // Only a width change can alter the natural height of the cards.
    let lastWidth = -1;
    const observer = new ResizeObserver(() => {
      if (list.offsetWidth === lastWidth) return;
      lastWidth = list.offsetWidth;
      equalize();
    });
    observer.observe(list);

    let active = true;
    document.fonts.ready.then(() => active && equalize());

    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  return listRef;
};

export const ProjectsSection = () => {
  const listRef = useEqualCardHeights();

  return (
    <section id="projects" className="pb-16 lg:py-24">
      <div className="container">
        <SectionHeader 
          eyebrow="Real-world Results" 
          title="All My Projects" 
          description="See how I transformed concepts into reality with my projects, covering the full Data lifecycle, 
                        as well as 3D, cybersecurity and web development." 
        />
        <div ref={listRef} className="flex flex-col mt-10 md:mt-20 gap-20">
          {portfolioProjects.map((project, projectIndex) => (
            <Card 
              key={project.title} 
              className="px-8 pt-8 pb-0 md:pt-12 md:px-10 lg:pt-16 lg:px-20 sticky flex flex-col"
              style={{
                top: `calc(64px + ${projectIndex * 40}px)`,
              }}
            >
              <div className="flex flex-col grow lg:grid lg:grid-cols-2 lg:gap-16">
                <div className="lg:pb-16">
                  <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
                    <span>{project.company}</span>
                    <span>&bull;</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-serif text-2xl mt-2 md:text-4xl md:mt-5">{project.title}</h3>
                  <hr className="border-t-2 border-white/5 mt-4 md:mt-5"/>
                  <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                    {project.results.map((result) => (
                      <li key={result.title} className="flex gap-2 text-sm md:text-base text-white/50">
                        <CheckCircleIcon className="size-5 md:size-6" />
                        <span>{result.title}</span>
                      </li>
                    ))}                
                  </ul>
                  <a href={project.link} target='_blank' rel="noopener noreferrer">
                    <button className="bg-white text-gray-950 h-12 w-full md:w-auto px-6 rounded-xl font-semibold inline-flex items-center justify-center gap-2 mt-8">
                      <span>Visit Live Site</span>
                      <ArrowUpRightIcon className="size-4" />
                    </button>
                  </a>
                </div>
                <div className="relative flex flex-col grow">
                  <Image src={project.image} alt={project.title} className="grow object-cover object-left mt-8 -mb-4 md:-mb-0 lg:mt-0 lg:absolute lg:h-full lg:w-auto lg:max-w-none lg:min-w-[calc(100%+5rem)] rounded-xl lg:rounded-r-none" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
