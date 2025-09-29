import "./App.css";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { IoMenu } from "react-icons/io5";

function App() {
  return (
    <>
      <div className="main-wrapper">
        <div className="nav-bar">
          <img src="" alt="" className="logo" />
          <Sheet>
            <SheetTrigger>
              <IoMenu></IoMenu>
            </SheetTrigger>
            <SheetContent className="block md:hidden flex flex-col justify-center items-center">
              <a href="#home">HOME</a>
              <a href="#projects">PROJECTS</a>
              <a href="#tech-stack">TECH STACK</a>
              <a href="#contact">CONTACT</a>
            </SheetContent>
          </Sheet>
          <div className="hidden md:flex">
            <div className="nav-items">
              <p id="home">HOME</p>
              <p id="projects">PROJECTS</p>
              <p id="tech-stack">TECH STACK</p>
              <p id="contact">CONTACT</p>
            </div>
            <button id="download-cv">DOWNLOAD CV</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
