import clsx from "clsx"
import type { LucideIcon } from "lucide-react"

type Icons = {
    icon: LucideIcon,
    height?: number,
    size?: number,
    className?: string
}
const Icon = ({ icon: IconComponent, height, size, className }: Icons) => {
    return (
        <div className={clsx(className)}>
            <IconComponent size={size} />
        </div>
    )
}
export default Icon