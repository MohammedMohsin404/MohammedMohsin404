import type { NextPage } from "next"
import Link from "next/link"
import Background from "../components/Background"
import Seo from "../components/Seo"
import LoaderPage from "../components/LoaderPage"
import Menus from "../components/Menus"
import ProfileCard from "../components/ProfileCard"
import "react-loading-skeleton/dist/skeleton.css"
import client, {
  currentMenu,
  currentWork,
  hasGraphqlConfig,
  showMenu,
} from "../apollo-client"
import profileOperations from "../graphqlOperations/profile"
import { ProfileData } from "../types"
import { useReactiveVar } from "@apollo/client"
import { menus, personalInfo } from "../data"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Toaster } from "react-hot-toast"
import WorkLb from "../components/worksPage/WorkLb"
import SideMenuLb from "../components/SideMenuLb"
import { BiMenu } from "react-icons/bi"

interface Props {
  profileData: ProfileData
}

const fallbackProfileData: ProfileData = {
  id: "fallback-profile",
  cv: personalInfo.cvUrl,
  name: personalInfo.fullName,
  ownersPhoto: {
    url: personalInfo.avatarUrl,
  },
  bgImages: [{ url: "/images/g-9.jpg" }],
}

const clipPaths = [
  "polygon(0 50%, 100% 50%, 100% 50%, 0 50%)",
  "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
]

const Home: NextPage<Props> = ({ profileData }) => {
  const menuId = useReactiveVar(currentMenu)
  const workId = useReactiveVar(currentWork)
  const sideMenu = useReactiveVar(showMenu)
  const [loaderPage, setLoaderPage] = useState<boolean>(true)

  useEffect(() => {
    const timeoutId = setTimeout(() => setLoaderPage(false), 500)
    return () => {
      clearTimeout(timeoutId)
    }
  }, [setLoaderPage])

  return (
    <main className="relative flex items-center justify-center min-h-screen home">
      <Seo />

      {loaderPage && <LoaderPage />}

      <Background />

      <AnimatePresence>
        {workId && <WorkLb workId={workId} reactiveVar={currentWork} />}
      </AnimatePresence>

      <SideMenuLb
        profile={profileData}
        sideMenu={sideMenu}
        showMenu={showMenu}
      />

      <button
        onClick={() => showMenu(true)}
        className="fixed z-40 flex items-center justify-center text-white rounded-full top-6 right-6 w-14 h-14 bg-main-orange lg:hidden"
      >
        <BiMenu className="w-10 h-10" />
      </button>

      <section className="z-10 w-full h-full lg:w-[115rem] xl:w-[126.8rem] lg:h-[62.5rem] lg:flex p-10 sm:p-24 lg:p-0">
        <Menus showSideMenu={showMenu} />
        <ProfileCard profileData={profileData} />

        <div className="xl:w-[70.5rem] lg:w-[66rem] w-full h-full lg:py-6">
          <div className="relative bg-gray-900 h-full before:content-[''] before:absolute before:top-0 before:left-0 before:right-[0.7rem] before:h-6 before:bg-gray-900 before:z-30 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-[0.7rem] after:h-6 after:bg-gray-900 after:z-30">
            <AnimatePresence mode="wait">
              {menus.map(
                (m) =>
                  menuId === m.id && (
                    <motion.div
                      key={m.id}
                      className="w-full h-full max-h-full bg-gray-900"
                      initial="initialState"
                      animate="animateState"
                      exit="exitState"
                      transition={{
                        duration: 0.75,
                      }}
                      variants={{
                        initialState: {
                          opacity: 0,
                          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
                        },
                        animateState: {
                          opacity: 1,
                          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
                        },
                        exitState: {
                          clipPath:
                            clipPaths[
                              Math.floor(Math.random() * clipPaths.length)
                            ],
                        },
                      }}
                    >
                      <m.Component />
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <footer className="sr-only">
        <h2>Mohammed Mohsin, founder of Mohsin Momentum</h2>
        <p>
          Mohammed Mohsin is a web developer and SEO specialist based in
          Bangladesh and working remotely worldwide. He helps local service
          businesses get more calls and bookings with fast websites, local SEO,
          technical SEO and AI-search visibility.
        </p>
        <nav aria-label="Mohammed Mohsin profiles">
          <Link href="/mohammed-mohsin"><a>About Mohammed Mohsin</a></Link>
          <a href="https://mohsin-momentum.vercel.app">Mohsin Momentum</a>
          <a href="https://www.linkedin.com/in/mohammed-mohsin404/">LinkedIn</a>
          <a href="https://github.com/MohammedMohsin404">GitHub</a>
        </nav>
      </footer>
      <Toaster />
    </main>
  )
}

export async function getStaticProps() {
  return {
    props: {
      profileData: fallbackProfileData,
    },
  }
}

export default Home
