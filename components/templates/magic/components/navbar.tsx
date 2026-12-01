import { HomeIcon } from "lucide-react";
import Link from "next/link";
import type { MagicData } from "../schema";
import type { TemplateMode } from "../../registry";
import { cn } from "../lib/utils";
import { buttonVariants } from "../ui/button";
import { Separator } from "../ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Dock, DockIcon } from "./dock";
import { LINK_LABELS, iconFor } from "./icons";
import { ModeToggle } from "./mode-toggle";

export function Navbar({
  links,
  email,
  mode = "public",
}: {
  links: MagicData["basics"]["links"];
  email?: string;
  mode?: TemplateMode;
}) {
  const preview = mode === "preview";
  const navLinks = links.filter((l) => l.showInNavbar);
  // resumes often have an email but no links — still give visitors a way to reach out
  if (email && !links.some((l) => l.kind === "email")) {
    navLinks.push({ kind: "email", url: `mailto:${email}`, showInNavbar: true });
  }

  return (
    <div
      className={cn(
        "pointer-events-none inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14",
        preview ? "sticky" : "fixed",
      )}
    >
      <div
        className={cn(
          "bottom-0 inset-x-0 h-16 w-full bg-background to-transparent backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)] dark:bg-background",
          preview ? "absolute" : "fixed",
        )}
      />
      <Dock className="z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-1 bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)] transform-gpu dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]">
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link href="#hero" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-12")}>
                <HomeIcon className="size-4" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p>Home</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>

        {navLinks.length > 0 && <Separator orientation="vertical" className="h-full" />}

        {navLinks.map((link, i) => {
          const Icon = iconFor(link.kind);
          const label = link.label ?? LINK_LABELS[link.kind];
          return (
            <DockIcon key={`${link.kind}-${i}`}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={link.url}
                    target={link.kind === "email" ? undefined : "_blank"}
                    className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-12")}
                  >
                    <Icon className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{label}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          );
        })}

        <Separator orientation="vertical" className="h-full py-2" />
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <ModeToggle />
            </TooltipTrigger>
            <TooltipContent>
              <p>Theme</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
    </div>
  );
}
