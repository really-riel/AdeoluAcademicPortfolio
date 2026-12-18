import React from "react";
import { FaGoogleScholar } from "react-icons/fa6";
import { IoLogoGithub, IoLogoLinkedin, IoLogoTwitter } from "react-icons/io5";

const Footer = () => {
  const year = new Date().getFullYear().toString();
  return (
    <footer className="w-full p-4 text-white bg-blue-950">
      <div className="flex items-center justify-between max-w-[1000px] mx-auto gap-3">
        <p> &copy; {year} Adeolu Adeyinka. Designed & built by me.</p>

        <div className="flex items-center gap-3 *:text-[clamp(1rem,_1rem_+_1vw,_1.5rem)] ">
          {/*  <a href="https://twitter.com/really__riel" target="_blank">
            <IoLogoTwitter />
          </a> */}
          <a href="http://www.linkedin.com/in/adeolu-adeyinka " target="_blank">
            <IoLogoLinkedin />{" "}
          </a>
          <a href="https://github.com/really-riel" target="_blank">
            {" "}
            <IoLogoGithub />
          </a>
          <a
            href="https://scholar.google.com/citations?hl=en&user=B7Eo0xkAAAAJ"
            target="_blank"
          >
            {" "}
            <FaGoogleScholar />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
