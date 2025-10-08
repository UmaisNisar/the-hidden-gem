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

export function ScheduleDialog({ text = "Schedule a Photography or Videography Session", className = "" }: ScheduleDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className={className}>
          {text}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-6xl h-[90vh] sm:h-[90vh] bg-zinc-900 border-zinc-800 p-0 sm:rounded-xl">
        <DialogHeader className="p-4 border-b border-zinc-800">
          <DialogTitle className="text-2xl font-bold tracking-tight text-white">
            Schedule Your Sports Media Session
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 bg-white rounded-lg overflow-hidden m-2">
          <InlineWidget
            url={CALENDLY_URL}
            styles={{
              height: 'calc(90vh - 80px)', // Subtract header height + margins
              width: "100%",
              margin: 0,
              padding: 0,
            }}
            pageSettings={{
              backgroundColor: 'ffffff',
              hideEventTypeDetails: false,
              hideLandingPageDetails: false,
              primaryColor: '000000',
              textColor: '000000'
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}