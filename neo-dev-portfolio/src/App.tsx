import "./App.css";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { IoMenu } from "react-icons/io5";
import { Button } from "@/components/ui/button";

function App() {
  return (
    <>
      <div className="main-wrapper max-w-9/10 mx-auto">
        <div className="main-nav-wrapper md:flex md:justify-between md:items-center">
          <div className="nav-wrapper flex place-content-between md:my-[1.5rem]">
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
      </div>
    </>
  );
}

export default App;
