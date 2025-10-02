// components/Header.tsx
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
      <h1 className="text-2xl font-bold text-gray-800">TSender</h1>
      <div className="flex items-center gap-4">
        <a
          href="https://github.com/your-username/your-repo"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
        >
          <FaGithub size={20} />
          <span className="hidden sm:inline">GitHub</span>
        </a>
        <ConnectButton />
      </div>
    </header>
  );
}
