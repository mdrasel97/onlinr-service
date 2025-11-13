import React from "react";
import HomeSlaider from "./HomeSlaider";
import DashboardPage from "./DashboardPage";
import SuccessStudents from "./SuccessStudents";
import SingleVideoPlayer from "./SingleVideoPlayer";
import ReactFastMarquee from "./ReactFastMarquee/ReactFastMarquee";
import MyDatePicker from "./MyDatePicker/MyDatePicker";
import HeroSection from "./HeroSection/HeroSection";
import ExactLayout from "./ExactLayout";
import Testimonials from "./Testimonials/Testimonials";
import ImpactNumbers from "./ImpactNumbers/ImpactNumbers";
import InfoCard from "./InfoCard/InfoCard";
import CareerRoadmap from "./CareerRoadmap";
import InstituteMap from "./InstituteMap";
import OurFacility from "./OurFacility";
import CourseListHome from "./CourseListHome";
import ExpertInstructors from "./ExpertInstructors";
import Banner from "@/Shared/Banner";
import LatestNews from "./latestNews/LatestNews";
import Welcome from "./wellcome/Welcome";
import WhyChooseUs from "./whyChooseUs/WhyChooseUs";
import YouTubeVideo from "./youTubeVideo/YouTubeVideo";

const Home = () => {
  return (
    <div className="bg-white">
      <Banner />
      <Welcome />
      <LatestNews />
      <YouTubeVideo />
      <WhyChooseUs />

      {/* <HomeSlaider /> */}
      {/* <ReactFastMarquee></ReactFastMarquee> */}
      {/* <HeroSection /> */}
      {/* <ExactLayout /> */}
      {/* <InstituteMap></InstituteMap> */}
      {/* <OurFacility></OurFacility> */}
      {/* <InfoCard></InfoCard> */}
      {/* <DashboardPage></DashboardPage> */}
      {/* <CourseListHome></CourseListHome> */}
      {/* <ExpertInstructors></ExpertInstructors> */}
      {/* <SuccessStudents></SuccessStudents> */}
      {/* <SingleVideoPlayer /> */}
      {/* <MyDatePicker /> */}
      {/* <CareerRoadmap></CareerRoadmap> */}
      {/* <Testimonials></Testimonials> */}
      {/* <ImpactNumbers></ImpactNumbers> */}
    </div>
  );
};

export default Home;
