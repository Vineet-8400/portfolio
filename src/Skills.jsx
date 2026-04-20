
import './Skills.css'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { FaPython } from "react-icons/fa";
import { FaJava } from "react-icons/fa";
import { BiLogoSpringBoot } from "react-icons/bi";
import { DiMysql } from "react-icons/di";

import { DiMongodb } from "react-icons/di";
import { LuArrowLeftRight } from "react-icons/lu";
import { FaGitAlt } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";
import React, { useContext } from 'react'
import ModeContext from './ModeContext';


function Skills() {

  const { mode } = useContext(ModeContext);

  return (
    <>

      <div id='skills' className={`w-full px-[1%] py-10 scroll-mt-10 ${mode ? 'bg-white text-black' : 'bg-[#121212] text-white'}`}>
        <h2 className='text-center text-5xl pb-10 autoShow'>My Skills</h2>



        <VerticalTimeline lineColor='gray'>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<FaHtml5 />}
            iconStyle={{ color: "#e64917" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>HTML</h3>
          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<FaCss3Alt />}
            iconStyle={{ color: "blue" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>CSS</h3>

          </VerticalTimelineElement>



          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<IoLogoJavascript />}
            iconStyle={{ color: "yellow" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>JavaScript</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<FaPython />}
            iconStyle={{ color: "yellow" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>Python</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<FaJava />}
            iconStyle={{ color: "yellow" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>Java</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<BiLogoSpringBoot />}
            iconStyle={{ color: "yellow" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>Spring Boot</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<DiMysql />}
            iconStyle={{ color: "green" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>MySQL</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<DiMongodb />}
            iconStyle={{ color: "green" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>MongoDB</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<LuArrowLeftRight />}
            iconStyle={{}}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>REST API</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<FaGitAlt />}
            iconStyle={{ color: "#f23708" }}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>Git</h3>

          </VerticalTimelineElement>


          <VerticalTimelineElement
            contentStyle={{ boxShadow: "0px 1px 10px gray", backgroundColor: mode ? "white" : "#6a7282" }}
            icon={<VscGithubInverted />}
            iconStyle={{}}
            contentArrowStyle={{ borderRight: "5px solid gray" }}
          >
            <h3 className={`vertical-timeline-element-title font-bold ${mode ? 'text-gray-500' : 'text-white'} text-center`}>GitHub</h3>

          </VerticalTimelineElement>






        </VerticalTimeline>

      </div>

    </>
  )
}

export default Skills