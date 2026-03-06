import { cn } from "@utils/classNames";
import "./avatar.css";
import type { Size } from "@/types/types";

export interface AvatarProps {
    src?: string;
    alt?: string;
    name?: string;
    size?: Size;
    className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
    src,
    alt = "Avatar",
    name = "?",
    size = "md",
    className,
}) => {
    const getInitial = () => name.charAt(0).toUpperCase();

    return (
        <div className={cn("avatar", `avatar-${size}`, className)}>
            {src ? (
                <img src={src} alt={alt} className="avatar-image" />
            ) : (
                <span className="avatar-initial">{getInitial()}</span>
            )}
        </div>
    );
};

export default Avatar;
