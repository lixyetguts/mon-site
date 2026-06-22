import "./globals.css";

export const metadata = {
  title: "LixyetGuts",
  description:
    "Bonjour, je me spécialise dans le développement. Voici mes réseaux sociaux avec quoi me contacter.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
