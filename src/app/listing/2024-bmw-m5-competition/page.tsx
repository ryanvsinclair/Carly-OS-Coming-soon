"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Share2,
  MessageSquare,
  Calendar,
  Shield,
  Star,
  Send, 
  X,
  ArrowLeft,
  Gauge,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RequestAppointmentPopup } from "@/components/test-drive/RequestAppointmentPopup";
import type { ReactNode } from "react";

/* ===============================
   InfoCard Component
================================ */
function InfoCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-[#12151B] border border-[#E5E7EB] dark:border-[#1F2937] rounded-xl p-4">
      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <div className="font-semibold text-[#0B0D10] dark:text-white">
        {value}
      </div>
    </div>
  );
}

export default function BMWListingPage() {
  const router = useRouter();

  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messageSubmitted, setMessageSubmitted] = useState(false);

  const [descExpanded, setDescExpanded] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=80",
  ];

  const descriptionText =
    "Brand new 2024 BMW M5 Competition with M xDrive. The ultimate executive sports sedan featuring a 4.4L twin-turbo V8 producing 617 HP. Equipped with premium packages and meticulously maintained. This is the perfect blend of luxury and performance.";

  const description =
    "Brand new 2024 BMW M5 Competition with M xDrive. The ultimate executive sports sedan featuring a 4.4L twin-turbo V8 producing 617 HP. Equipped with premium packages and meticulously maintained. This is the perfect blend of luxury and performance.";

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0D10]">
      {/* HEADER */}
      <div className="sticky top-0 z-50 flex items-center bg-[#FAFAFA]/80 dark:bg-[#0B0D10]/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-[#1F2937] px-4 py-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
      </div>

      {/* ================= SPLIT LAYOUT ================= */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* TOP SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">
            {/* OVERVIEW */}
            <div className="bg-white dark:bg-[#12151B] rounded-2xl p-6 border border-[#E5E7EB] dark:border-[#1F2937]">
              <h3 className="font-semibold mb-4">Overview</h3>
              <div className="grid grid-cols-2 gap-4">
                <InfoCard
                  label="Mileage"
                  value="2,400 mi"
                  icon={<Gauge className="w-4 h-4" />}
                />
                <InfoCard
                  label="Year"
                  value="2024"
                  icon={<Calendar className="w-4 h-4" />}
                />
                <InfoCard label="Transmission" value="8-Speed Auto" />
                <InfoCard label="Fuel" value="Gasoline" />
                <InfoCard label="Body" value="Sedan" />
                <InfoCard label="Location" value="Los Angeles, CA" />
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 rounded-xl px-4 py-3">
                <Shield className="w-4 h-4" />
                <span className="font-medium">
                  Factory warranty included • Expires 2028
                </span>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="bg-white dark:bg-[#12151B] rounded-2xl p-6 border border-[#E5E7EB] dark:border-[#1F2937] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#3B82F6]/10 rounded-full flex items-center justify-center">
                  E
                </div>
                <div>
                  <div className="font-semibold">Premium Motors</div>
                  <div className="text-sm">⭐ 9.2 (342)</div>
                </div>
              </div>

              <Button
                className="w-full bg-[#3B82F6] hover:bg-[#2563EB]"
                onClick={() => {
                  setIsMessageDialogOpen(true);
                  setMessageSubmitted(false);
                }}
              >
                Message Seller
              </Button>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsAppointmentOpen(true)}
              >
                Request Appointment
              </Button>
            </div>

            {/* TITLE */}
            <h1 className="text-3xl font-bold">2024 BMW M5 Competition</h1>

            {/* PRICE */}
            <div className="text-4xl font-bold">$89,900</div>
          </div>

          {/* RIGHT COLUMN IMAGE WITH OVERLAY */}
          <div className="h-full">
            <div className="relative h-full w-full rounded-2xl overflow-hidden border border-[#E5E7EB] dark:border-[#1F2937]">
              <img
                src={images[currentImageIndex]}
                className="w-full h-full object-cover"
                alt="BMW"
              />

              {/* Description Overlay */}
              <div
                className={
                  `absolute bottom-0 left-0 right-0 backdrop-blur-sm bg-white/50 dark:bg-[#0B0D10]/50 ` +
                  `border-t border-[#E5E7EB]/60 dark:border-[#1F2937]/60 transition-all duration-300 ease-out ` +
                  (descExpanded ? "max-h-[90%]" : "max-h-[25%]")
                }
              >
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold">Description</h3>
                    <button
                      onClick={() => setDescExpanded(!descExpanded)}
                      className="text-xs font-medium text-[#3B82F6] hover:text-[#2563EB]"
                    >
                      {descExpanded ? "Read less" : "Read more"}
                    </button>
                  </div>

                  <p
                    className={
                      `text-sm leading-relaxed transition-all duration-300 ` +
                      (descExpanded ? "" : "line-clamp-3")
                    }
                  >
                    {description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* LOWER SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-14">
          <div>
            <h2 className="font-semibold mb-3">Additional Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-muted-foreground">Exterior</div>
                Frozen Marina Bay Blue
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Interior</div>
                Black Merino Leather
              </div>
              <div>
                <div className="text-xs text-muted-foreground">VIN</div>
                WBS83EW07PC82****
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Stock</div>
                M5-2024-001
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-3">Features</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                "M xDrive AWD",
                "Carbon Ceramic Brakes",
                "Bowers & Wilkins Sound",
                "Adaptive M Suspension",
                "Merino Leather",
                "HUD",
                "Night Vision",
                "Executive Package",
              ].map((f) => (
                <div key={f} className="text-sm">
                  • {f}
                </div>
              ))}
            </div>
          </div>
        </div>{" "}
        {/* ✅ THIS WAS MISSING */}
        {/* APPOINTMENT POPUP */}
        <RequestAppointmentPopup
          open={isAppointmentOpen}
          onClose={() => setIsAppointmentOpen(false)}
          vehicle={
            {
              id: "m5-demo",
              make: "BMW",
              model: "M5 Competition",
              year: 2024,
              price: 89900,
              images: images,
            } as any
          }
          onSubmit={(data) => {
            console.log("Appointment Request:", data);
          }}
        />
      </div>

      {/* MESSAGE MODAL */}
      {isMessageDialogOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#12151B] rounded-lg shadow-xl max-w-lg w-full mx-4 overflow-hidden">
            {messageSubmitted ? (
              <div className="text-center py-10 space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-light mb-2">Message Sent</h3>
                  <p className="text-muted-foreground text-sm">
                    The dealer has received your message and will respond
                    shortly.
                  </p>
                </div>
                <Button
                  className="mx-auto bg-[#3B82F6] hover:bg-[#2563EB]"
                  onClick={() => {
                    setIsMessageDialogOpen(false);
                    setMessageSubmitted(false);
                    setMessage("");
                  }}
                >
                  Close
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between p-4 border-b">
                  <h2 className="font-semibold">Message Seller</h2>
                  <button onClick={() => setIsMessageDialogOpen(false)}>
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full h-32 border rounded-lg p-3"
                    placeholder="Ask about availability, pricing, or schedule a viewing..."
                  />
                </div>

                <div className="flex gap-3 p-4 border-t">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsMessageDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1"
                    disabled={!message.trim()}
                    onClick={() => {
                      if (!message.trim()) return;
                      setMessageSubmitted(true);
                    }}
                  >
                    <Send className="w-4 h-4" /> Send
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
