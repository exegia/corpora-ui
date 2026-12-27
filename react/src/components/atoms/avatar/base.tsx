import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import type { IAvatarProps, TUserType } from "./type"
import { cn } from "@/lib/utils"
import {
  initialsFrom,
  loaderSizes,
  ringClasses,
  sizeClasses,
  statusClasses,
} from "./utils"
import { User } from "lucide-react"
import { VerifiedBadge } from "./verified"
import { Skeleton } from "@/components/ui/skeleton"
import { Loader } from "../loader"

export default function Base<T extends TUserType>({
  user,
  size = "sm",
  className,
  loading,
  audio,
}: IAvatarProps<T>) {
  return (
    <div
      className={cn(
        "relative",
        audio && "group/avatar flex items-center justify-center"
      )}
    >
      {
        /* Animated Story Ring — suppressed while loading; identity first */
        audio && !loading && (
          <div
            className={cn(
              "-inset-1 from-audio-ring-1 via-audio-ring-2 to-audio-ring-3 blur-xs absolute rounded-full bg-linear-to-tr transition-all duration-500",
              ringClasses[audio]
            )}
          />
        )
      }
      <Avatar className={cn(sizeClasses[size], className)}>
        <AvatarImage src={user?.avatarUrl} alt={user?.firstName} />
        <AvatarFallback>
          {initialsFrom(user) ?? <User className="size-4" aria-hidden="true" />}
        </AvatarFallback>
        {loading && (
          <Skeleton className="inset-0 absolute rounded-full ring-1 ring-border/50 dark:[--skeleton-highlight:--alpha(var(--color-white)/14%)]" />
        )}
        {user && user.status && !loading && size !== "sm" && (
          <AvatarBadge className={statusClasses[user.status]} />
        )}
        {user && user.verified && !loading && size !== "sm" && (
          <span className="-top-0.5 -right-0.5 absolute">
            <VerifiedBadge />
          </span>
        )}
      </Avatar>
      {loading && (
        <div className="inset-0 absolute flex items-center justify-center">
          <Loader type="dots" size={loaderSizes[size]} />
        </div>
      )}
    </div>
  )
}
