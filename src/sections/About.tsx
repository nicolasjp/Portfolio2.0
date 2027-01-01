'use client';
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
//import bookImage from "@/assets/images/book-cover.png";
import bookImage from "@/assets/images/book.jpg";
import Image from "next/image";
import GithubIcon from "@/assets/icons/github.svg";
import HadoopIcon from "@/assets/icons/hadoop.svg";
import KeycloakIcon from "@/assets/icons/keycloak.svg";
import Python from "@/assets/icons/python.svg";
import RBACIcon from "@/assets/icons/rbac.svg";
import SQLIcon from "@/assets/icons/serveur-sql.svg";
import ShellIcon from "@/assets/icons/shell.svg";
import QlikIcon from "@/assets/icons/qlik.svg";
import GitIcon from "@/assets/icons/git.svg";
import BabylonIcon from "@/assets/icons/babylon.svg";
import AzureIcon from "@/assets/icons/azure.svg";
import AWSIcon from "@/assets/icons/aws.svg";
import DatabricksIcon from "@/assets/icons/databricks.svg";
import ApacheSparkIcon from "@/assets/icons/apacheSpark.svg";
import PowerBIIcon from "@/assets/icons/powerBI.svg";
import ConfluenceIcon from "@/assets/icons/confluence.svg";
import SynapseIcon from "@/assets/icons/synapse.svg";
import LinuxIcon from "@/assets/icons/linux.svg";
import DBTIcon from "@/assets/icons/dbt.svg";
import BigQueryIcon from "@/assets/icons/bigquery.svg";
import TerraformIcon from "@/assets/icons/terraform.svg";
import AirflowIcon from "@/assets/icons/airflow.svg";
import GCPIcon from "@/assets/icons/gcp.svg";

//import mapImage from "@/assets/images/map.png";
import mapImage from "@/assets/images/toulouse.png";
import smileMemoji from "@/assets/images/memoji-smile.png";
import { CardHeader } from "@/components/CardHeader";
import { ToolboxItems } from "@/components/ToolboxItems"; 
import { motion } from "framer-motion";
import { useRef } from "react";

const toolboxItems = [
  {
    title: 'DBT',
    iconType: DBTIcon,
  },
  {
    title: 'Big Query',
    iconType: BigQueryIcon,
  },
  {
    title: 'Azure Synapse',
    iconType: SynapseIcon,
  },
  {
    title: 'Databricks',
    iconType: DatabricksIcon,
  },
  {
    title: 'Apache Spark',
    iconType: ApacheSparkIcon,
  },
   {
    title: 'SQL',
    iconType: SQLIcon,
  },
  {
    title: 'Azure',
    iconType: AzureIcon,
  },
  {
    title: 'GCP',
    iconType: GCPIcon,
  },
  {
    title: 'AWS',
    iconType: AWSIcon,
  },
  {
    title: 'Power BI',
    iconType: PowerBIIcon,
  },
  {
    title: 'Hadoop',
    iconType: HadoopIcon,
  },
  {
    title: 'Qlik',
    iconType: QlikIcon,
  },
  {
    title: 'Python',
    iconType: Python,
  },
  {
    title: 'Shell',
    iconType: ShellIcon,
  },
  {
    title: 'Confluence',
    iconType: ConfluenceIcon,
  },
  {
    title: 'Airflow',
    iconType: AirflowIcon,
  },
  {
    title: 'Terraform',
    iconType: TerraformIcon,
  },
  {
    title: 'Linux',
    iconType: LinuxIcon,
  },
  {
    title: 'Git',
    iconType: GitIcon,
  },
  {
    title: 'Github',
    iconType: GithubIcon,
  },
  // {
  //   title: 'Keycloak',
  //   iconType: KeycloakIcon,
  // },
  // {
  //   title: 'RBAC',
  //   iconType: RBACIcon,
  // },
  // {
  //   title: 'Babylon.js',
  //   iconType: BabylonIcon,
  // },  
]

const hobbies = [
  {
    title: 'Tennis',
    emoji: '🎾',
    left: '5%',
    top: '5%',
  },
  {
    title: 'Running',
    emoji: '🏃‍♂️',
    left: '40%',
    top: '5%',
  },
  {
    title: 'Piano',
    emoji: '🎹',
    left: '35%',
    top: '40%',
  },
  {
    title: 'Gaming',
    emoji: '🎮',
    left: '10%',
    top: '35%',
  },
  {
    title: 'Music',
    emoji: '🎵',
    left: '65%',
    top: '42%',
  },
  {
    title: 'Fitness',
    emoji: '🏋️‍♂️',
    left: '5%',
    top: '65%',
  },
  {
    title: 'Reading',
    emoji: '📚',
    left: '45%',
    top: '70%',
  },
  {
    title: 'Travel',
    emoji: '✈️',
    left: '77%',
    top: '73%',
  },
  {
    title: 'Skiing',
    emoji: '⛷️',
    left: '75%',
    top: '-10%',
  },
  {
    title: 'Stock market',
    emoji: '📈',
    left: '70%',
    top: '15%',
  }
]

const formations = [
  {
    title: 'Master MIAGE - IDP course @ UT3 - Paul Sabatier (2022-2024)',
    emoji: '🧑‍💻',
  },
  {
    title: 'MIASHS bachelor\'s degree @ UT3 - Paul Sabatier (2019-2022)',
    emoji: '🧑‍💻',
  },
  {
    title: 'Certificate of Initiation in Aeronautics (BIA) - (2015-2016)',
    emoji: '✈️',
  },
]

const certifications = [
  {
    title: '<strong> HashiCorp Terraform Associate (004) (November 2026)</strong>',
    emoji: '🏛️',
  },
  {
    title: '<strong> dbt Analytics Engineering (April 2026)</strong>',
    emoji: '💻',
  },
  {
    title: '<strong>Databricks Data Engineer - Associate (March 2025)</strong>',
    emoji: '💻',
  },
  {
    title: 'AWS Solutions Architect - Associate (January 2025)',
    emoji: '🌐',
  },
  {
    title: 'AWS Cloud Practitioner (October 2024)',
    emoji: '🌐',//⭐
  },
  // {
  //   title: 'Language Assessment (Level C1-2) @ EF Auckland (2023)',
  //   emoji: '🌟',
  // },
]

export const AboutSection = () => {
  const constraintRef = useRef(null);

  return (
    <div id="about" className="py-20 lg:py-28">
      <div className="container">
        <SectionHeader 
          eyebrow="About Me" 
          title="A Glimpse Into My World" 
          description="Learn more about who I am, what I do, and what inspires me."
        />
        <div className="mt-20 flex flex-col gap-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5 lg:grid-cols-3">
            <Card className="h-[320px] md:col-span-2 lg:col-span-1">
              <CardHeader 
                title="My reads" 
                description="Discover the book I'm immersed in right now." 
              />
              <div className="w-40 mx-auto mt-2 md:mt-0">
                <Image src={bookImage} alt="Book cover" />
              </div>
            </Card>
            <Card className="h-[320px] md:col-span-3 lg:col-span-2">
              <CardHeader 
                title="My Toolbox" 
                description="Explore the technologies and tools I use to craft exceptional digital experiences." 
                className=""
              />
              <ToolboxItems items={toolboxItems} className="" itemsWrapperClassName="animate-move-left [animation-duration:40s]" />
              <ToolboxItems items={toolboxItems} className="mt-6" itemsWrapperClassName="animate-move-right [animation-duration:30s]" />
            </Card>
          </div>



          <div className="flex flex-col gap-8">
            <Card className="p-0 flex flex-col">
              <CardHeader
                title="Education"
                description="Have a look at my academic background."
                className="px-6 py-6"
              />
              <div className="flex flex-wrap gap-3 px-6 pb-6">
                {formations.map((formation) => (
                  <div key={formation.title} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 max-w-full">
                    <span>{formation.emoji}</span>
                    <span className="font-medium text-white/80 break-words">{formation.title}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-0 flex flex-col">
              <CardHeader
                title="Certifications"
                description="Check out the certifications I've earned."
                className="px-6 py-6"
              />
              <div className="flex flex-wrap gap-3 px-6 pb-6">
                {certifications.map((certification) => (
                  <div key={certification.title} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 max-w-full">
                    <span>{certification.emoji}</span>
                    <span className="font-medium text-white/80 break-words" dangerouslySetInnerHTML={{ __html: certification.title }} />
                  </div>
                ))}
              </div>
            </Card>
          </div>




          <div className="grid grid-cols-1 md:grid-cols-5 lg:grid-cols-3 gap-8"> 
            <Card className="h-[320px] p-0 flex flex-col md:col-span-3 lg:col-span-2">
              <CardHeader 
                title="Beyond the Code" 
                description="Explore my interests and hobbies beyond the digital realm."
                className="px-6 py-6" 
              />
              <div className="relative flex-1" ref={constraintRef}>
                {hobbies.map((hobby) => (
                  <motion.div key={hobby.title} className="inline-flex items-center gap-2 px-6 bg-gradient-to-r from-emerald-300 to-sky-400 rounded-full py-1.5 absolute" 
                    style={{
                      left: hobby.left,
                      top: hobby.top,
                    }} 
                    drag
                    dragConstraints={constraintRef}
                  >
                    <span className="font-medium text-gray-950 overflow-hidden whitespace-nowrap">{hobby.title}</span>
                    <span>{hobby.emoji}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
            <Card className="h-[320px] p-0 relative md:col-span-2 lg:col-span-1">
              <Image src={mapImage} alt="map" className="h-full w-full object-cover object-left-top"/>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-20 rounded-full  after:content-[''] after:absolute after:inset-0 after:outline after:outline-2 after:-outline-offset-2 after:rounded-full after:outline-gray-950/30">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-20 animate-ping [animation-duration:2s]"></div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-10"></div>
                <Image src={smileMemoji} alt="smiling memoji" className="size-20" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
