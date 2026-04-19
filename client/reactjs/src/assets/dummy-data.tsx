import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart upload',
        desc: 'Upload your product images and a model photo - our AI instantly produces professional lifestyle imagery.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant Generation',
        desc: 'optimized formats for social, web and more - create a variety of content in seconds, not days.',
    },
    {       
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video synthesis',
        desc: 'Create engaging video content in seconds.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '$10',
        desc: 'Try this platform at no cost.',
        credits: 25,
        features: [
            '25 Credits',
            'Standard quality',
            'No watermark',
            'Slower generation speed',
            'Email support'
        ]
    },
    {
        id: 'pro',
        name: 'Pro',
        price: '$29',
        desc: 'Creators and small teams.',
        credits: 80,
        features: [
            '80 Credits',
            'HD quality',
            'No watermark',
            'Video generation',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'Ultra',
        price: '$99',
        desc: 'scale across teams and agencies.',
        credits: 300,
        features: [
            '300 Credits',
            'FHD quality',
            'No watermark',
            'Video generation',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
    {
        question: 'What do I need to generate ad creatives?',
        answer: 'You only need a product image and a short prompt. You can also upload a model photo to create realistic lifestyle visuals in seconds.'
    },
    {
        question: 'Can I create both images and videos?',
        answer: 'Yes. You can generate static product creatives and short video variations optimized for social ads, reels, and landing pages.'
    },
    {
        question: 'How fast are generations completed?',
        answer: 'Most image generations complete within seconds, while video generations usually take a bit longer depending on quality and duration settings.'
    },
    {
        question: 'Can I use generated content for commercial ads?',
        answer: 'Yes. Paid plans include commercial usage, so you can use generated assets in ad campaigns, product pages, and marketing channels.'
    },
    {
        question: 'Do you store my uploaded product photos?',
        answer: 'Your uploads are stored securely to process generations and keep project history. You can manage or remove assets from your workspace anytime.'
    }
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "Twitter", url: "#" },
            { name: "LinkedIn", url: "https://www.linkedin.com/in/monika-kshirsagar/" },
            { name: "GitHub", url: "https://github.com/Monika19727" }
        ]
    }
];