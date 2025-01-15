import type { Metadata } from "next";
import "./globals.css";

// const crimsonText = Crimson_Text({
//   subsets: ["latin"],
//   weight: ["400", "600", "700"],
// });
export const metadata: Metadata = {
  title: "Nina Mindel",
  description: "My portfolio!",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // const [removeScroll, setRemoveScroll] = useState(false);
  return (
    // <html lang="en" className="overflow-x-hidden ">
    //   <body
    //     className={`${crimsonText.className} min-h-screen flex flex-col w-full overflow-x-hidden`}
    //   >
    <>{children}</>
    //   </body>
    // </html>
  );
}
