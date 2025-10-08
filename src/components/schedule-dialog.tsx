"use client";

import { InlineWidget } from "react-calendly";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CALENDLY_URL } from "@/lib/constants";

interface ScheduleDialogProps {
  text?: string;
  className?: string;
}

export function ScheduleDialog({
  text = "Schedule a Photography or Videography Session",
  className = "",
}: ScheduleDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className={className}>{text}</Button>
      </DialogTrigger>

      <DialogContent
        className="
          bg-zinc-900 border-zinc-800 p-0 flex flex-col
          h-[90vh]
          w-full
          rounded-none
          sm:rounded-xl
          sm:w-[90vw]
          sm:max-w-6xl
        "
      >
        {/* Header */}
        <DialogHeader className="p-4 border-b border-zinc-800">
          <DialogTitle className="text-lg sm:text-2xl font-bold tracking-tight text-white">
            Schedule Your Sports Media Session
          </DialogTitle>
        </DialogHeader>

        {/* Calendly Embed */}
        <div className="flex-1 overflow-hidden bg-white rounded-none sm:rounded-lg m-0 sm:m-2">
          <InlineWidget
            url={CALENDLY_URL}
            styles={{
              height: "100%",
              width: "100%",
            }}
            pageSettings={{
              backgroundColor: "ffffff",
              hideEventTypeDetails: false,
              hideLandingPageDetails: false,
              primaryColor: "000000",
              textColor: "000000",
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
