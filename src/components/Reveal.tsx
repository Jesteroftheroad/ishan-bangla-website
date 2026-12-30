import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

/**
 * Fades content in as it scrolls into view. The pre-rendered HTML is fully
 * visible; only elements still below the fold are hidden after load, so
 * crawlers and slow phones never wait for JavaScript to see text.
 */
export function Reveal({ as: Tag = 'div', delay = 0, className, children }: {
  as?: ElementType; delay?: number; className?: string; children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    let done = 0
    const clear = () => {
      el.classList.remove('reveal-wait', 'reveal-in')
      el.style.transitionDelay = ''
    }
    el.classList.add('reveal-wait')
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.style.transitionDelay = `${delay}s`
      el.classList.add('reveal-in')
      io.disconnect()
      // Drop the classes once shown, so hover effects on the element work again.
      done = window.setTimeout(clear, delay * 1000 + 750)
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(done)
      clear()
    }
  }, [delay])

  return <Tag ref={ref} className={className}>{children}</Tag>
}
