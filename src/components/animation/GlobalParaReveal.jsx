"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

const GlobalParaReveal = () => {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === "undefined") return;

    let ctx = gsap.context(() => {})
    const splits = []

    const timer = setTimeout(() => {
      ctx.add(() => {
        const elements = document.querySelectorAll("[data-para-effect]")

        elements.forEach((el) => {
          if (el.dataset.splitInitialized) return
          el.dataset.splitInitialized = "true"

          const split = new SplitText(el, {
            type: "words",
            wordsClass: "word",
          })
          
          split.words.forEach(word => {
            const parentClasses = word.parentElement.className;
            if (parentClasses) {
              word.className = `word ${parentClasses}`; 
            }
          })
          
          splits.push(split)

          gsap.fromTo(split.words, {
            filter: "blur(1vw)",
            opacity: 0,
            scale: 0.95,
          }, {
            filter: "blur(0px)",
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power1.inOut",
            stagger: { amount: 0.4 },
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
      splits.forEach((split) => split.revert())
      document.querySelectorAll("[data-para-effect]").forEach((el) => {
        delete el.dataset.splitInitialized
      })
      ctx.revert()
    }
  }, [pathname])

  return null
}

export default GlobalParaReveal