import Link from "next/link";
import type { MagicData } from "../schema";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { iconFor } from "./icons";

type Achievement = MagicData["achievements"][number];

/** Timeline item (was HackathonCard in the original site). */
export function AchievementCard({ item }: { item: Achievement }) {
  const { title, description, date, location, imageUrl, links } = item;

  return (
    <li className="relative ml-10 py-4">
      <div className="absolute -left-16 top-2 flex items-center justify-center bg-white rounded-full">
        <Avatar className="border size-12 m-auto">
          {imageUrl && <AvatarImage src={imageUrl} alt={title} className="object-contain" />}
          <AvatarFallback>{title[0]}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex flex-1 flex-col justify-start gap-1">
        {date && <time className="text-xs text-muted-foreground">{date}</time>}
        <h2 className="font-semibold leading-none">{title}</h2>
        {location && <p className="text-sm text-muted-foreground">{location}</p>}
        {description && (
          <span className="prose dark:prose-invert text-sm text-muted-foreground">{description}</span>
        )}
      </div>
      {links.length > 0 && (
        <div className="mt-2 flex flex-row flex-wrap items-start gap-2">
          {links.map((link, idx) => {
            const Icon = iconFor(link.kind);
            return (
              <Link href={link.url} key={idx} target="_blank">
                <Badge title={link.label} className="flex gap-2">
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Badge>
              </Link>
            );
          })}
        </div>
      )}
    </li>
  );
}
