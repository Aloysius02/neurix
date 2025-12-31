import {
    MessageCircleQuestion,
    Brain,
    Globe,
    Zap,
    HelpCircle,
    TrendingUp,
    AudioWaveform,
    ChartNoAxesColumn,
    Disc2,
    Cast,
    SlidersHorizontal
} from "lucide-react";
import {
    FaDiscord,
    FaXTwitter,
    FaInstagram,
    FaTelegram,
    FaFacebookF
} from "react-icons/fa6";

import discord from "/collaboration/discord.png";
import figma from "/collaboration/figma.png";
import framer from "/collaboration/framer.png";
import notion from "/collaboration/notion.png";
import photoshop from "/collaboration/photoshop.png";
import protopie from "/collaboration/protopie.png";
import raindrop from "/collaboration/raindrop.png";
import slack from "/collaboration/slack.png";

const navLinks = [
    {
        label: "Features",
        link: "features"
    },
    {
        label: "Collaboration",
        link: "collaboration"
    },
    {
        label: "Services",
        link: "services"
    },
    {
        label: "Pricing",
        link: "pricing"
    },
    {
        label: "CTA",
        link: "cta"
    }
];

const benefits = [
    {
        id: "0",
        title: "Ask Anything Instantly",
        text: "Get clear answers to your questions right away without digging through multiple platforms.",
        icon: MessageCircleQuestion,
        color: "#3B82F6"
    },
    {
        id: "1",
        title: "Smarter Every Day",
        text: "Powered by advanced language understanding to deliver precise and meaningful responses.",
        icon: Brain,
        color: "#8B5CF6"
    },
    {
        id: "2",
        title: "Access Anywhere",
        text: "Use the AI chatbot seamlessly across all devices, wherever you are.",
        icon: Globe,
        color: "#06B6D4"
    },
    {
        id: "3",
        title: "Lightning-Fast Replies",
        text: "Receive responses in seconds, saving time and boosting productivity.",
        icon: Zap,
        color: "#F59E0B"
    },
    {
        id: "4",
        title: "Unlimited Questions",
        text: "Feel free to explore ideas and ask as many questions as you want without friction.",
        icon: HelpCircle,
        color: "#22C55E"
    },
    {
        id: "5",
        title: "Continuously Improving",
        text: "The system adapts and evolves to provide better answers with every interaction.",
        icon: TrendingUp,
        color: "#EF4444"
    }
];

const collabContent = [
    {
        id: "0",
        title: "Effortless Integration",
        text: "Powered by intelligent automation and robust security, it enables teams to collaborate more efficiently."
    },
    {
        id: "1",
        title: "Intelligent Automation"
    },
    {
        id: "2",
        title: "Advanced Security"
    }
];

const collabApps = [
    {
        id: "0",
        title: "Figma",
        icon: figma,
        width: 26,
        height: 36
    },
    {
        id: "1",
        title: "Notion",
        icon: notion,
        width: 34,
        height: 36
    },
    {
        id: "2",
        title: "Discord",
        icon: discord,
        width: 36,
        height: 28
    },
    {
        id: "3",
        title: "Slack",
        icon: slack,
        width: 34,
        height: 35
    },
    {
        id: "4",
        title: "Photoshop",
        icon: photoshop,
        width: 34,
        height: 34
    },
    {
        id: "5",
        title: "Protopie",
        icon: protopie,
        width: 34,
        height: 34
    },
    {
        id: "6",
        title: "Framer",
        icon: framer,
        width: 26,
        height: 34
    },
    {
        id: "7",
        title: "Raindrop",
        icon: raindrop,
        width: 38,
        height: 32
    }
];

const neurixServices = [
    "Next-Gen Image Generation",
    "Advanced Image Enhancement",
    "Effortless Platform Integration"
];

const servicesIcons = [
    { icon: AudioWaveform },
    { icon: ChartNoAxesColumn },
    { icon: Disc2 },
    { icon: Cast },
    { icon: SlidersHorizontal }
];

const pricing = [
    {
        id: "0",
        title: "Basic",
        description: "AI chatbot, personalized recommendations",
        price: "0",
        features: [
            "An AI chatbot that can understand your queries",
            "Personalized recommendations based on your preferences",
            "Ability to explore the app and its features without any cost"
        ]
    },
    {
        id: "1",
        title: "Premium",
        description:
            "Advanced AI chatbot, priority support, analytics dashboard",
        price: "0",
        features: [
            "An advanced AI chatbot that can understand complex queries",
            "An analytics dashboard to track your conversations",
            "Priority support to solve issues quickly"
        ]
    },
    {
        id: "2",
        title: "Enterprise",
        description: "Custom AI chatbot, advanced analytics, dedicated account",
        price: "0",
        features: [
            "An AI chatbot that can understand your queries",
            "Personalized recommendations based on your preferences",
            "Ability to explore the app and its features without any cost"
        ]
    }
];

const socials = [
    {
        id: "0",
        title: "Discord",
        icon: FaDiscord,
        url: "#"
    },
    {
        id: "1",
        title: "Twitter",
        icon: FaXTwitter,
        url: "#"
    },
    {
        id: "2",
        title: "Instagram",
        icon: FaInstagram,
        url: "#"
    },
    {
        id: "3",
        title: "Telegram",
        icon: FaTelegram,
        url: "#"
    },
    {
        id: "4",
        title: "Facebook",
        icon: FaFacebookF,
        url: "#"
    }
];
export {
    navLinks,
    benefits,
    collabContent,
    collabApps,
    servicesIcons,
    neurixServices,
    pricing,
    socials
};
