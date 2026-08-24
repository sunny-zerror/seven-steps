"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const GlobalBlurReveal = () => {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === "undefined") return;

    let ctx = gsap.context(() => { })

    const timer = setTimeout(() => {
      ctx.add(() => {
        const elements = document.querySelectorAll("[data-blur-effect]")

        elements.forEach((el) => {
          if (el.dataset.imgInitialized) return
          el.dataset.imgInitialized = "true"

          gsap.fromTo(el, {
            filter: "blur(1vw)",
            opacity: 0,
          }, {
            filter: "blur(0px)",
            opacity: 1,
            duration: 1.2,
            ease: "power1.inOut",
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          })
        })
      })
    }, 300)

    return () => {
      clearTimeout(timer)
      document.querySelectorAll("[data-blur-effect]").forEach((el) => {
        delete el.dataset.imgInitialized
      })
      ctx.revert()
    }
  }, [pathname])

  return null
}

export default GlobalBlurReveal
