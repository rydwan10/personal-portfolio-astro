import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"

const matches = (query: string) => window.matchMedia(query).matches

// The script in Layout.astro sets the theme on load and saves later changes.
function toggleTheme(button: HTMLElement) {
    const root = document.documentElement
    const isDark = !root.classList.contains("dark")

    const apply = () => {
        root.classList.toggle("dark", isDark)
    }
    if (
        !document.startViewTransition ||
        matches("(prefers-reduced-motion: reduce)")
    ) {
        apply()
        return
    }

    // Reveal the new theme as a circle growing out of the button.
    const rect = button.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
    )
    root.dataset.themeSwitch = ""
    const transition = document.startViewTransition(apply)
    transition.ready
        .then(() => {
            root.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration: 550,
                    easing: "cubic-bezier(0.65, 0, 0.35, 1)",
                    pseudoElement: "::view-transition-new(root)",
                }
            )
        })
        // The browser may skip the animation; the theme still changes.
        .catch(() => {})
    transition.finished.finally(() => {
        delete root.dataset.themeSwitch
    })
}

export function ModeToggle() {
    return (
        <Button
            variant="outline"
            size="icon"
            onClick={(event) => toggleTheme(event.currentTarget)}
        >
            <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}
