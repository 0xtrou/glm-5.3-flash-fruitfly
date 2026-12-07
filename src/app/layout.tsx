import type { Metadata } from "next";
import { Be_Vietnam_Pro, Geist_Mono } from "next/font/google";
import PostHogInit from "@/components/PostHogInit";
import { BASE_PATH, SITE_URL } from "@/lib/site";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  title: {
    default: "FLYTAPE — Two Trained Fly Brains Generating Live Music",
    template: "%s · FLYTAPE",
  },
  description:
    "DJ FLYWIRE × MC JANELIA: two spiking neural networks built on real Drosophila neuron reconstructions, trained with reward-modulated STDP, generating every note of their live set from their own spikes. 100% brain-generated, zero scripted notes.",
  keywords: [
    "fly brain",
    "fruit fly connectome",
    "spiking neural network",
    "neural sonification",
    "generative music",
    "R-STDP",
    "FlyWire",
    "NeuroMorpho",
    "three.js",
    "Web Audio",
  ],
  authors: [{ name: "The Connectome Crew" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "FLYTAPE",
    title: "FLYTAPE — Two Trained Fly Brains Generating Live Music",
    description:
      "Real fly-neuron wiring + reward-modulated STDP = two brains that learned to play. Every note is a spike. Zero scripted notes.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FLYTAPE — two trained fly brains playing live" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FLYTAPE — Two Trained Fly Brains Generating Live Music",
    description:
      "Spiking networks on real Drosophila morphology, trained with R-STDP, playing a live set from their own spikes.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${beVietnam.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <PostHogInit />
        {/* this app registers no service worker — any SW scoped to our path is a
            leftover and serves stale chunks forever. The origin is shared with
            other apps, so only touch registrations under BASE_PATH and leave
            other apps' SWs and caches alone. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){if(new URL(r.scope).pathname.indexOf('" +
              BASE_PATH +
              "/')===0)r.unregister()})})}",
          }}
        />
      </body>
    </html>
  );
}
