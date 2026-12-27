import * as React from "react"

// Text wordmark, used until an official DevStack logo is added.
const IcDevstack = ({ className = "" }: { className?: string }) => (
    <span
        className={`flex h-12 items-center text-3xl font-bold tracking-tight ${className}`}
    >
        DevStack
    </span>
)

export default IcDevstack
