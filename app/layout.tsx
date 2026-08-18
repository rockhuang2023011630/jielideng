import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "接力灯｜乡村教师连续教学助理",
  description: "让下一节课，更懂这个班。班情备课、可视化课件、课后复盘与连续班级记忆。",
  metadataBase: new URL("https://jielideng-teacher.hnuoke.chatgpt.site"),
  openGraph: {
    title: "接力灯｜让下一节课，更懂这个班",
    description: "基于真实班情生成教学目标、可视化课件与分层练习，并通过课后复盘让理解持续接力。",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "接力灯连续教学助理" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "接力灯｜让下一节课，更懂这个班",
    description: "班情备课 · 可视化课件 · 课后复盘 · 连续记忆",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
