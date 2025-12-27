import {
    MessageCircleQuestion,
    Brain,
    Globe,
    Zap,
    HelpCircle,
    TrendingUp
} from "lucide-react";

const navLinks = [
    {
        label: "Features",
        link: "features"
    },
    {
        label: "Pricing",
        link: "pricing"
    },
    {
        label: "How to use",
        link: "how to use"
    },
    {
        label: "Roadmap",
        link: "roadmap"
    },
    {
        label: "New Account",
        link: "new account"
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

export { navLinks, benefits };
