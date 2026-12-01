"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";

const noopSubscribe = () => () => {};

export function GitHubContributions({ username }: { username: string }) {
  const { resolvedTheme } = useTheme();
  // Client-only: the calendar reads the current date and fetches contributions in the browser.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  if (!mounted) return <div className="w-full h-[150px]" />;

  return (
    <div className="w-full mx-auto">
      <GitHubCalendar
        username={username}
        colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
        fontSize={12}
        blockSize={12}
        theme={{
          dark: ["#0d1117", "#3ae374", "#27ae60", "#239a3b", "#196127"],
          light: ["#ebedf0", "#c6e48b", "#7bc96f", "#239a3b", "#196127"],
        }}
      />
    </div>
  );
}
