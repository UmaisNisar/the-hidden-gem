"use client";

import { PopupButton } from "react-calendly";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL } from "@/lib/constants";
import { useEffect, useState } from "react";

interface ScheduleButtonProps {
  text?: string;
  className?: string;
}

export function ScheduleButton({ 
  text = "Schedule a shoot", 
  className 
}: ScheduleButtonProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button className={className}>
        {text}
      </Button>
    );
  }

  return (
    <PopupButton
      url={CALENDLY_URL}
      text={text}
      className={className}
      rootElement={document.getElementById("__next") || document.body}
    />
  );
}
