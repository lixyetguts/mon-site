"use client";

import { motion } from "framer-motion";
import {
  FaInstagram,
  FaTiktok,
  FaDiscord,
  FaSnapchat,
  FaCode,
} from "react-icons/fa";

const socials = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/lixyetguts27?igsh=b25zZWo1djgxNXg3",
    icon: <FaInstagram />,
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@lixyetguts27?_r=1&_t=ZN-97PNd8aJkQg",
    icon: <FaTiktok />,
  },
  {
    name: "Discord",
    url: "https://discord.com/users/1248306051808497697",
    icon: <FaDiscord />,
  },
  {
    name: "Snapchat",
    url: "https://www.snapchat.com/add/sashafontan22?share_id=DdH9HdFQixc&locale=fr-FR",
    icon: <FaSnapchat />,
  },
];

export default function Home() {
  return (
    <main className="main">

      <div className="background"></div>

      <motion.div
        className="card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >

        <motion.img
          src="/avatar.jpg"
          alt="LixyetGuts"
          className="avatar"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.7 }}
        />

        <h1 className="title">
          LixyetGuts
        </h1>

        <div className="badge">
          POPCAT
        </div>

        <p className="description">
          Bonjour, je me spécialise dans le développement.
          <br />
          Voici mes réseaux sociaux avec quoi me contacter.
          <br />
          N'hésitez pas à m'ajouter.
        </p>

        <div className="skills">

          <div className="skill">
            <FaCode />
            Développeur
          </div>

          <div className="skill">
            💜 Néon
          </div>

        </div>

        <div className="socials">

          {socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="socialButton"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
              }}
            >
              {social.icon}
              {social.name}
            </motion.a>
          ))}

        </div>

      </motion.div>

    </main>
  );
}
