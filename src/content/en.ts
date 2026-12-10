/**
 * English copy for the whole site.
 * To add Arabic: create src/content/ar.ts typed as `SiteContent`, add it to
 * src/content/index.ts, and the layout picks up `dir: "rtl"` from there.
 */
export const en = {
  meta: {
    title: "Mohammed Alsayani · Mobile Application Developer (iOS & Flutter)",
    description:
      "Mobile developer in Riyadh building native Swift/SwiftUI and Flutter apps. 10+ apps live on the App Store and Google Play, 100K+ downloads across the Gulf.",
  },
  nav: {
    home: "Home",
    apps: "Apps",
    experience: "Experience",
    contact: "Contact",
    theme: "Toggle theme",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Mobile Application Developer · Riyadh",
    typing: "iOS · Swift & SwiftUI · Flutter",
    headline: "I build the apps people open without thinking twice.",
    intro:
      "For four years I've been shipping iOS and Android apps for companies across the Gulf, native in Swift and SwiftUI, cross-platform in Flutter. Bookings, rides, food orders, payments: the everyday stuff that has to just work.",
    primaryCta: "See the apps",
    secondaryCta: "Say hello",
  },
  stats: [
    { value: 10, suffix: "+", label: "apps live on the App Store & Google Play" },
    { value: 100, suffix: "K+", label: "downloads across the Gulf" },
    { value: 4, suffix: "+", label: "years shipping mobile apps" },
  ],
  about: {
    title: "About",
    paragraphs: [
      "I'm the developer who cares about the parts nobody screenshots: the payment sheet that never double-charges, the driver pin that glides instead of jumps, the release that goes out on Thursday without a hotfix on Friday.",
      "I work across the whole cycle: architecture (Clean Architecture, BLoC), payment gateways, live maps and real-time tracking, testing, and the unglamorous last mile of build automation and store review. I've also mentored junior developers and run code reviews along the way.",
      "Today I'm at CleanLife, owning the customer app end to end, in Flutter and in native SwiftUI side by side.",
    ],
  },
  apps: {
    title: "Featured apps",
    subtitle: "A few of the apps I've built and shipped. Tap a store to try them.",
    appStore: "App Store",
    googlePlay: "Google Play",
    techLabel: "Built with",
    screenshotsAlt: "{name} screenshots from the store listing",
    items: {
      cleanlife: {
        name: "CleanLife",
        tagline: "On-demand home services",
        description:
          "Book a cleaner or a technician in a few taps. I rebuilt the Flutter app from scratch and ship a native SwiftUI iOS app alongside it: the booking journey, wallet and coupons, Tap Payments with Apple Pay, in-app chat and maps.",
        badge: "100K+ downloads",
        tech: ["SwiftUI", "Flutter", "Tap Payments", "Apple Pay", "Socket.IO"],
      },
      waselni: {
        name: "Waselni",
        tagline: "Ride-hailing for university students",
        description:
          "Pairs students who drive with students who need a ride to campus. I built both the Rider and the Captain apps: live map tracking, background location, H3 geospatial matching, in-app chat and MyFatoorah payments.",
        tech: ["Flutter", "Live maps", "H3", "MyFatoorah", "Background location"],
        rider: "Rider",
        captain: "Captain",
      },
      qoot: {
        name: "Qoot",
        tagline: "Food delivery, three apps in one system",
        description:
          "Customer, driver and restaurant apps that talk to each other in real time: order tracking, chat and Tap Payments checkout.",
        tech: ["Flutter", "Real-time tracking", "Tap Payments", "Chat"],
      },
      istisharati: {
        name: "Istisharati",
        tagline: "Legal consultation",
        description:
          "Connects 10,000+ people across the Gulf and Egypt with licensed legal advisors. I built the client app, its analytics and the release pipeline.",
        badge: "10K+ users",
        tech: ["Flutter", "GetX", "Firebase Analytics"],
      },
      icar: {
        name: "iCar",
        tagline: "Car maintenance reminders",
        description: "Logs every service your car gets and reminds you when the next one is due, so the car doesn't have to remind you the hard way.",
        tech: ["Flutter", "Reminders", "Service history"],
      },
      bzzz: {
        name: "Bzzz",
        tagline: "Social activities & events",
        description: "Discover what's happening nearby, join activities and meet people who like the same things.",
        tech: ["Flutter", "Social"],
      },
      salonbook: {
        name: "SalonBook",
        tagline: "Salon booking & beauty store",
        description: "Book salon appointments and shop beauty products in one app, with multiple payment options.",
        tech: ["Flutter", "Bookings", "E-commerce"],
      },
    },
  },
  stack: {
    title: "Tools I reach for",
  },
  experience: {
    title: "Experience",
    present: "Present",
    items: [
      {
        company: "CleanLife",
        location: "Riyadh",
        role: "Mobile Application Developer",
        type: "Full-time",
        start: "Apr 2026",
        end: null,
        points: [
          "Building production apps in Flutter and native SwiftUI for both internal operations and customers.",
          "Architecting scalable, maintainable iOS and Android codebases from the ground up.",
          "Owning the full app lifecycle, from requirements and design through development and release.",
        ],
      },
      {
        company: "Alholol Solutions",
        location: "Riyadh",
        role: "Mobile Application Developer",
        type: "Full-time",
        start: "Dec 2024",
        end: "Apr 2026",
        points: [
          "Architected cross-platform Flutter apps with Clean Architecture and BLoC.",
          "Led delivery end to end, from requirements and architecture to App Store and Play Store release.",
          "Mentored junior developers and ran code reviews.",
          "Worked with product, design and backend teams in Agile/Scrum.",
        ],
      },
      {
        company: "Kayan Intelligence",
        location: "Jeddah",
        role: "Mobile Application Developer",
        type: "Full-time",
        start: "Jan 2024",
        end: "Dec 2024",
        points: [
          "Built 3 production Flutter apps in parallel, from scratch to store release.",
          "Integrated payment gateways (Moyasar, Tap Payments), REST APIs and third-party SDKs.",
          "Delivered every project with zero critical post-release bugs.",
        ],
      },
      {
        company: "RQMNAH",
        location: "Jeddah",
        role: "Mobile Application Developer",
        type: "Contract",
        start: "Jan 2022",
        end: "Jan 2024",
        points: [
          "Delivered custom Flutter apps across fintech, logistics and e-commerce.",
          "Cut build and release time with CI/CD pipelines (GitHub Actions, Fastlane).",
          "Managed client requirements and technical architecture across several projects at once.",
        ],
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      { name: "Languages & UI", items: ["Swift", "SwiftUI", "Dart", "Flutter", "Kotlin"] },
      { name: "Architecture & state", items: ["Clean Architecture", "MVVM", "BLoC / Cubit", "Riverpod", "Provider", "GetX", "Freezed", "GetIt / Injectable"] },
      { name: "Backend & real-time", items: ["Firebase", "REST APIs", "Socket.IO", "JWT", "AWS S3"] },
      { name: "Maps & location", items: ["Google Maps", "Google Places", "H3 geospatial", "Background location", "Live tracking"] },
      { name: "Payments", items: ["Tap Payments", "Apple Pay", "MyFatoorah", "Moyasar", "PayTabs", "In-app purchases"] },
      { name: "Quality", items: ["Unit, widget & integration tests", "BDD (Gherkin)", "Performance profiling", "Sentry", "Crashlytics"] },
      { name: "Release", items: ["GitHub Actions", "Fastlane", "Codemagic", "App Store & Play releases"] },
      { name: "Product details", items: ["RTL localization", "Deep linking", "Push notifications", "Design systems", "Figma"] },
    ],
  },
  credentials: {
    title: "Certifications & education",
    certifications: [
      { name: "Flutter Advanced Course: Bloc and MVVM Pattern", issuer: "Udemy" },
      { name: "Google IT Support Professional Certificate", issuer: "Coursera" },
      { name: "IBM Cybersecurity Analyst Professional Certificate", issuer: "IBM Security Learning Services" },
      { name: "TOEFL English Language Certificate", issuer: "YALY Institute, Sana'a" },
    ],
    education: {
      degree: "Bachelor's in Computer Science & Information Technology",
      school: "Ibb University",
      year: "2023",
    },
    languages: "Arabic (native) · English (advanced)",
  },
  contact: {
    title: "Got an app that needs to ship?",
    body: "Whether it's a product you're building, an idea you're sketching, or a Flutter or SwiftUI question, I'd like to hear about it. Email is the quickest way to reach me.",
    cta: "Email me",
    or: "or find me on",
  },
  footer: {
    builtBy: "Designed & built in Riyadh.",
    templateCredit: "Based on the open-source portfolio template by",
    license: "MIT License",
  },
};

export type SiteContent = typeof en;
