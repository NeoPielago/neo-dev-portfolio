import "./App.css";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { IoMenu } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import SplitText from "./components/ui/SplitText";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { GrProjects } from "react-icons/gr";

function App() {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };
  return (
    <>
      <div className="main-wrapper max-w-9/10 mx-auto">
        <div
          className="main-nav-wrapper md:flex md:justify-between md:items-center"
          id="home"
        >
          <div className="nav-wrapper pt-[20px] flex place-content-between md:my-[1.5rem] md:pt-0">
            <a href="#home">
              <img
                src="./src/assets/neo_logo.svg"
                alt="website logo"
                className="cursor-pointer w-12"
              />
            </a>

            {/* nav bar for > md breakpoints */}
            <Sheet>
              <SheetTrigger className="md:hidden text-white text-4xl cursor-pointer">
                <IoMenu></IoMenu>
              </SheetTrigger>
              <SheetContent className="md:hidden flex justify-center items-center text-white font-medium bg-[#14223E]">
                <a href="#home">HOME</a>
                <a href="#projects">PROJECTS</a>
                <a href="#tech-stack">TECH STACK</a>
                <a href="#contact">CONTACT</a>
                <a href="#" className="hover:underline">
                  DOWNLOAD CV
                </a>
              </SheetContent>
            </Sheet>
          </div>
          <div className="hidden md:flex text-white  gap-x-10">
            <div className="nav-items font-medium flex gap-x-20 items-center">
              <a href="#home">HOME</a>
              <a href="#projects">PROJECTS</a>
              <a href="#tech-stack">TECH STACK</a>
              <a href="#contact">CONTACT</a>
            </div>
          </div>
          <Button className="hidden md:block bg-[#4183FF] text-white cursor-pointer">
            DOWNLOAD CV
          </Button>
        </div>
        <div className="banner-wrapper flex flex-col md:flex-row-reverse md:justify-between my-[5rem]">
          <div className="image-wrapper flex justify-center  md:w-1/2">
            <img
              src="./src/assets/profile_picture.png"
              alt="profile image"
              className="max-w-xs lg:max-w-xl"
            />
          </div>
          <div className="banner-description-wrapper md:w-1/2">
            <p className="text-center mt-[1rem] text-white text-2xl md:text-left  xl:text-3xl">
              Hi I'm Neo
            </p>
            <div>
              <SplitText
                text="WEB"
                className="text-7xl font-bold text-white md:w-full md:text-6xl lg:text-7xl xl:text-8xl xl:w-full"
                delay={70}
                duration={2}
                ease="elastic.out(1,0.3)"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="left"
                onLetterAnimationComplete={handleAnimationComplete}
              />
            </div>
            <div>
              <SplitText
                text="DEVELOPER"
                className="text-7xl font-bold text-[#4183FF] md:w-full md:text-6xl lg:text-7xl xl:text-8xl xl:w-full"
                delay={90}
                duration={2}
                ease="elastic.out(1,0.3)"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="left"
                onLetterAnimationComplete={handleAnimationComplete}
              />
            </div>

            <p className="text-center text-white text-2xl font-light mt-[0.3rem] mb-[1rem] md:text-left xl:text-3xl">
              A dedicated developer specializing in modern web technlogies.
            </p>
            <div className="socials flex text-white justify-center align-center text-4xl gap-2.5 md:justify-start">
              <a href="https://github.com/NeoPielago" target="_blank">
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/john-mcquin-neo-pielago-641936147/"
                target="_blank"
              >
                <FaLinkedin />
              </a>
              <a href="mailto:neopielago123@gmail.com">
                <MdOutlineMailOutline />
              </a>
            </div>
          </div>
        </div>
        {/* my-[xrem] is what is causing the white space at the bottom filling in with a content should remove the space */}
        <section className="projects-section flex flex-col my-[15rem]">
          <div className="section-title flex items-center gap-2 text-white">
            <GrProjects className="text-2xl font-bold" />
            <h2 className="text-4xl font-bold" id="projects">
              PROJECTS
            </h2>
          </div>

          <div className="projects mx-auto my-16 grid grid-cols-1 xl:w-2/3 md:grid-cols-2 gap-10">
            <div className="md:col-start-1 md:col-end-2">
              <img
                src="./src/assets/projects-images/amazon-quicksight.png"
                alt="amazon quicksight image"
                className="aspect-[4/3] object-cover w-full rounded-lg"
              />
            </div>
            <div className="text-white md:col-start-2 md:col-end-3 md:row-start-1">
              <p className="text-2xl text-left font-bold">AWS Quicksight</p>
              <p className="text-lg text-left py-4">
                Leveraging Amazon QuickSight, I successfully implemented a
                complete data visualization pipeline, starting with ingesting a
                dataset and its interpretive manifest.json file from Amazon S3.
                I developed an analytical dashboard featuring key metrics like
                the "Number of Movies vs TV Shows by Release Year" and utilized
                advanced filtering to focus on specific content categories. This
                project validates my hands-on ability to connect cloud storage
                and analytics services (S3 and QuickSight) to produce
                professional, insightful data visualizations.
              </p>
              <div className="stack-section flex gap-x-2">
                <div className="rounded-lg p-2 outline outline-2 outline-white  font-semibold">
                  Amazon QuickSight
                </div>
                <div className="rounded-lg p-2 outline outline-2 outline-white font-semibold">
                  Amazon S3
                </div>
              </div>
            </div>

            <div className="md:col-start-1 md:col-end-2 md:row-start-2">
              <img
                src="./src/assets/projects-images/aws-security-iam.png"
                alt="amazon security and iam image"
                className="aspect-[4/3] object-cover w-full rounded-lg"
              />
            </div>
            <div className="text-white rounded-lg md:col-start-2 md:col-end-3 md:row-start-2">
              <p className="text-white text-2xl text-left font-bold">
                Cloud Security through IAM
              </p>
              <p className="text-lg text-left py-4">
                Focusing on Cloud Security, I utilized AWS Identity and Access
                Management (IAM) to design a secure access control framework for
                Amazon EC2 resources. I implemented resource tagging to
                differentiate 'production' from 'development' environments and
                authored a custom JSON policy that granted specific permissions
                restricted by these tags. This project validated my ability to
                enforce the principle of least privilege, as I successfully
                verified that the configuration allowed management of
                development instances while strictly blocking unauthorized
                actions on production servers.
              </p>
              <div className="stack-section flex gap-x-2">
                <div className="rounded-lg p-2 outline outline-2 outline-white  font-semibold">
                  Amazon IAM
                </div>
                <div className="rounded-lg p-2 outline outline-2 outline-white font-semibold">
                  Amazon EC2
                </div>
              </div>
            </div>

            <div className="md:col-start-1 md:col-end-2 md:row-start-3">
              <img
                src="./src/assets/projects-images/weather-app.png"
                alt="weather app image"
                className="aspect-[16/9] object-cover rounded-lg "
              />
            </div>
            <div className="text-white rounded-lg md:col-start-2 md:col-end-3 md:row-start-3">
              <p className="text-white text-2xl text-left font-bold">
                The Weather App
              </p>

              <p className="text-lg text-left py-4">
                Leveraging React and TypeScript, I successfully developed a
                dynamic weather application that provides real-time
                meteorological data. I engineered a responsive user interface
                using CSS and HTML, enabling users to seamlessly search for
                locations and view current weather conditions and forecasts.
                This project validates my proficiency in front-end development,
                specifically in building type-safe, component-based applications
                and integrating external APIs for dynamic data retrieval.
              </p>
              <div className="stack-section flex gap-x-2">
                <div className="rounded-lg p-2 outline outline-2 outline-white  font-semibold">
                  React
                </div>
                <div className="rounded-lg p-2 outline outline-2 outline-white font-semibold">
                  TypeScript
                </div>
                <div className="rounded-lg p-2 outline outline-2 outline-white font-semibold">
                  Tailwind Css
                </div>
                <div className="rounded-lg p-2 outline outline-2 outline-white font-semibold">
                  Fetch API
                </div>
              </div>
            </div>

            <div className="md:col-start-1 md:col-end-2 md:row-start-4">
              <img
                src="./src/assets/projects-images/checkout-home.png"
                alt="weather app image"
                className="aspect-[16/9] object-cover rounded-lg "
              />
            </div>
            <div className="text-white rounded-lg md:col-start-2 md:col-end-3 md:row-start-4">
              <p className="text-white text-2xl text-left font-bold">
                Checkout Ecommerce
              </p>

              <p className="text-lg text-left py-4">
                I developed a complete e-commerce storefront using pure Vanilla
                JavaScript, demonstrating expertise in foundational front-end
                programming. I structured the application to consume product
                data directly from a JSON file and then rendered all product
                listings onto the page by iteratively displaying that data. This
                process ensures a lightweight, high-performance application with
                a clean separation of data logic from the presentation layer.
                This project validates my ability to build robust, maintainable
                user interfaces using core web technologies and effective data
                rendering techniques.
              </p>
              <div className="stack-section flex gap-x-2">
                <div className="rounded-lg p-2 outline outline-2 outline-white  font-semibold">
                  HTML
                </div>
                <div className="rounded-lg p-2 outline outline-2 outline-white font-semibold">
                  CSS
                </div>
                <div className="rounded-lg p-2 outline outline-2 outline-white font-semibold">
                  Vanilla JS
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
