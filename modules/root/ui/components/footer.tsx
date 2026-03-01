'use client';

import Link from 'next/link';
import { FaGithub, FaInstagram, FaLinkedin, FaLocationArrow } from 'react-icons/fa';
import { IconType } from 'react-icons/lib';
import MagicButton from './button-magic';

const socialMedia: { id: number; Icon: IconType; link: string }[] = [
  {
    id: 1,
    Icon: FaGithub,
    link: 'https://github.com/chndrwali',
  },
  {
    id: 2,
    Icon: FaLinkedin,
    link: 'https://www.linkedin.com/in/chndrwali/',
  },
  {
    id: 3,
    Icon: FaInstagram,
    link: 'https://www.instagram.com/chndrwali',
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full pt-20 pb-10" id="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <img src="/footer.svg" alt="grid" className="w-full h-full opacity-50 " />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="font-bold text-4xl md:text-5xl text-center text-white lg:max-w-[45vw]">
          Ready to take <span className="text-blue-500">your</span> digital presence to the next level?
        </h1>
        <p className="text-muted-foreground md:mt-10 my-5 text-center">Reach out to me today and let&apos;s discuss how I can help you achieve your goals.</p>
        <Link prefetch href="/contact">
          <MagicButton title="Let's get in touch" icon={<FaLocationArrow />} position="right" />
        </Link>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-white text-sm md:font-normal font-light">Copyright &copy; {currentYear} Candra Wali Sanjaya</p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <Link prefetch key={info.id} href={info.link} target="_blank">
              <div className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300">
                <info.Icon className="size-5 fill-white" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
