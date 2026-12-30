import { useState, useEffect } from 'react';
import './header.css';

const Header = () => {
  const [showModal, setshowModal] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('currentMode') ?? 'dark');

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.remove('dark');
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
      document.body.classList.add('dark');
    }
  }, [theme]);

  return (
    <header className="flex items-center justify-between px-[2.4rem] mt-[1.2rem]">
      <div className="w-0 max-[700px]:hidden" aria-hidden="true" />

      <button
        className="hidden max-[700px]:flex icon-menu items-center justify-center text-center w-[2.4rem] h-[2.4rem] rounded-full bg-(--bgHeader) text-(--subtitle) border border-[rgba(244,165,96,0.249)] transition duration-200 shadow-[1px_1px_40px_rgba(35,35,36,0.165)] hover:text-(--title) hover:border-[rgb(244,165,96)] text-[1.2rem]"
        onClick={() => setshowModal(true)}
      />

      <nav className="max-[700px]:hidden bg-(--bgHeader) py-[0.77rem] px-[1.6rem] rounded-[55px] shadow-[1px_1px_40px_#2323242a]">
        <ul className="flex items-center gap-4">
          <li>
            <a href="" className="text-(--title) opacity-90 text-[0.88rem] font-medium hover:text-(--blue) hover:opacity-100 hover:text-[0.9rem]">
              About
            </a>
          </li>
          <li>
            <a href="" className="text-(--title) opacity-90 text-[0.88rem] font-medium hover:text-(--blue) hover:opacity-100 hover:text-[0.9rem]">
              Skills
            </a>
          </li>
          <li>
            <a href="" className="text-(--title) opacity-90 text-[0.88rem] font-medium hover:text-(--blue) hover:opacity-100 hover:text-[0.9rem]">
              Projects
            </a>
          </li>
          <li>
            <a href="" className="text-(--title) opacity-90 text-[0.88rem] font-medium hover:text-(--blue) hover:opacity-100 hover:text-[0.9rem]">
              contact
            </a>
          </li>
        </ul>
      </nav>

      <button
        onClick={() => {
          const nextTheme = theme === 'dark' ? 'light' : 'dark';
          localStorage.setItem('currentMode', nextTheme);
          setTheme(nextTheme);
        }}
        className="flex items-center justify-center text-center w-[2.4rem] h-[2.4rem] rounded-full bg-(--bgHeader) text-(--subtitle) border border-[rgba(244,165,96,0.249)] transition duration-200 shadow-[1px_1px_40px_rgba(35,35,36,0.165)] hover:text-(--title) hover:border-[rgb(244,165,96)] text-[1.2rem]"
      >
        <span className={theme === 'dark' ? 'icon-moon-o' : 'icon-brightness-up text-[rgb(255,165,0)]'}></span>
      </button>

      {showModal && (
  <div className="fixed inset-0 z-10 bg-[rgba(40,40,48,0.9)] backdrop-blur-xs">
    <ul className="modal w-[90%] mx-auto mt-8 rounded-2xl py-4 px-8 bg-(--secondary)">
      <li className="text-right border-b-0 pb-0 pt-[0.2rem] -mb-4">
        <button
          className="icon-cross inline-block text-[1.3rem] text-(--subtitle) transition-transform duration-300 hover:scale-110 hover:text-[crimson] hover:rotate-180"
          onClick={() => setshowModal(false)}
        />
      </li>
      <li className="border-b border-(--border) pb-[0.77rem] pt-2">
        <a href="" className="text-[1rem] font-medium text-(--title) opacity-90 hover:text-(--blue) hover:opacity-100">
          About
        </a>
      </li>
      <li className="border-b border-(--border) pb-[0.77rem] pt-2">
        <a href="" className="text-[1rem] font-medium text-(--title) opacity-90 hover:text-(--blue) hover:opacity-100">
          Skills
        </a>
      </li>
      <li className="border-b border-(--border) pb-[0.77rem] pt-2">
        <a href="" className="text-[1rem] font-medium text-(--title) opacity-90 hover:text-(--blue) hover:opacity-100">
          Projects
        </a>
      </li>
      <li className="border-b-0 pb-[0.77rem] pt-2">
        <a href="" className="text-[1rem] font-medium text-(--title) opacity-90 hover:text-(--blue) hover:opacity-100">
          contact
        </a>
      </li>
    </ul>
  </div>
)}
    </header>
  );
};

export default Header;
