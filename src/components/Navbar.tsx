// Navbar.tsx

const Navbar = () => {
  return (
    <nav className="w-full h-[92px] bg-[#1A1919] flex items-center justify-between px-8">

      {/* Logo */}
      <img
        src="/logo.png"
        alt="BotLeague"
        className="w-[290px] h-[58px] object-contain"
      />

      {/* Menu */}
      <ul className="flex gap-16 text-white text-[18px] font-medium">
        <li className="border-b-4 border-red-500 pb-2">
          Events
        </li>

        <li>Programs</li>
        <li>Community</li>
        <li>Ranks</li>
      </ul>

      {/* Buttons */}
      <div className="flex gap-4">
        <button className="border border-white text-white px-8 py-3 rounded-md font-semibold">
          LOGIN
        </button>

        <button className="bg-[#FF4A4A] text-white px-8 py-3 rounded-md font-semibold">
          REGISTER NOW
        </button>
      </div>
    </nav>
  );
};

export default Navbar;