
import blogPostImg1 from '../../assets/images/blog/blog-2-1.jpg';
import blogPostImg2 from '../../assets/images/blog/blog-2-2.jpg';
import blogPostImg3 from '../../assets/images/blog/blog-2-3.jpg';
import type { BlogCarouselItem, BlogPage, BlogPost, BlogsListItem } from './blogType';
import blogImg1 from "../../assets/images/blog/blog-2-1.jpg"
import blogImg2 from "../../assets/images/blog/blog-2-2.jpg"
import blogImg3 from "../../assets/images/blog/blog-2-3.jpg"
// blog List
import blogListImg1 from "../../assets/images/blog/blog-list-1-1.jpg";
import blogListImg2 from "../../assets/images/blog/blog-list-1-2.jpg";
import blogListImg3 from "../../assets/images/blog/blog-list-1-3.jpg";
import client1 from "../../assets/images/blog/blog-list-client-img-1.jpg";
import client2 from "../../assets/images/blog/blog-list-client-img-2.jpg";
import client3 from "../../assets/images/blog/blog-list-client-img-3.jpg";
import client4 from "../../assets/images/blog/blog-list-client-img-4.jpg";
import shape1 from "../../assets/images/shapes/blog-list-single-shape-1.png";
import shape2 from "../../assets/images/shapes/blog-list-single-shape-2.png";
//blog carousel
import blogCarouselImg1 from "../../assets/images/blog/blog-1-1.jpg";
import blogCarouselImg2 from "../../assets/images/blog/blog-1-2.jpg";
import blogCarouselImg3 from "../../assets/images/blog/blog-1-3.jpg";
import userImg1 from "../../assets/images/blog/blog-one-user-1-1.jpg";
import userImg2 from "../../assets/images/blog/blog-one-user-1-2.jpg";
import userImg3 from "../../assets/images/blog/blog-one-user-1-3.jpg";
export const blogPosts: BlogPost[] = [
    {
        id: 1,
        image: blogPostImg1,
        date: 'August 20, 2025',
        tags: ['Productivity', '★', 'Tech Innovation'],
        title: `Future of Artificial Intelligence: What's Next in 2025?`,
        text: 'As we move towards 2025, the landscape of artificial intelligence continues to evolve',
        link: '/blog-details',
    },
    {
        id: 2,
        image: blogPostImg2,
        date: 'March 15, 2025',
        tags: ['Technology', '★', 'Wellness'],
        title: '5 Essential Wellness Tips for a Healthier Lifestyle',
        text: "Achieving a healthier lifestyle doesn't have to be complicated.",
        link: '/blog-details',
    },
    {
        id: 3,
        image: blogPostImg3,
        date: 'July 10, 2025',
        tags: ['Sustainability', '★', 'Eco-Friendly'],
        title: 'Sustainable Fashion: How to Build an Eco-Friendly Wardrobe',
        text: 'This guide covers sustainable fabrics, ethical brands, and mindful shopping',
        link: '/blog-details',
    },
    {
        id: 4,
        image: blogPostImg1,
        date: 'October 2, 2025',
        tags: ['AI', '★', 'Innovation'],
        title: 'The Power of Automation in Modern Business',
        text: 'Automation is reshaping industries by improving efficiency and reducing costs.',
        link: '/blog-details',
    },
];

export const blogs: BlogPage[] = [
    // {
    //     id: 1,
    //     image: blogImg1,
    //     date: "August 20, 2025",
    //     tags: ["Productivity", "★", "Tech Innovation"],
    //     title: "Future of Artificial Intelligence: What's Next in 2025?",
    //     description: "We move towards 2025, the landscape of artificial intelligence.",
    //     link: "/blog-details",
    // },
    
];


export const blogPostsThree: BlogPost[] = [
    {
        id: 1,
        image: blogImg1,
        date: 'August 20, 2025',
        tags: ['Productivity', '★', 'Tech Innovation'],
        title: `Future of Artificial Intelligence: What's Next in 2025?`,
        text: 'As we move towards 2025, the landscape of artificial intelligence continues to evolve',
        link: '/blog-details',
    },
    {
        id: 2,
        image: blogImg2,
        date: 'March 15, 2025',
        tags: ['Technology', '★', 'Wellness'],
        title: '5 Essential Wellness Tips for a Healthier Lifestyle',
        text: "Achieving a healthier lifestyle doesn't have to be complicated.",
        link: '/blog-details',
    },
    {
        id: 3,
        image: blogImg3,
        date: 'July 10, 2025',
        tags: ['Sustainability', '★', 'Eco-Friendly'],
        title: 'Sustainable Fashion: How to Build an Eco-Friendly Wardrobe',
        text: 'This guide covers sustainable fabrics, ethical brands, and mindful shopping',
        link: '/blog-details',
    }
];

export const blogsListItems: BlogsListItem[] = [
    {
        id: 1,
        title: "Mastering the Art of Adapting to Changing Digital Marketing Algorithms",
        description:
            "Explore strategies for staying ahead in the ever-evolving world of digital advertising algorithms. Learn how to adjust your campaigns effectively to maintain visibility and performance.",
        date: "March 8, 2025",
        comments: 34,
        image: blogListImg1,
        clientImage: client1,
        author: "Alisa Olivia",
        shape: shape1,
        link: "/blog-details",
    },
    {
        id: 2,
        title: "Balancing Your Digital Marketing Budget: Strategies for Maximizing ROI",
        description:
            "Learn how to balance marketing investments and ROI through data-driven digital strategies. Understand cost-efficient ways to scale campaigns effectively.",
        date: "April 12, 2025",
        comments: 28,
        image: blogListImg2,
        clientImage: client2,
        author: "Thomas Alison",
        shape: shape2,
        link: "/blog-details",
    },
    {
        id: 3,
        title: "Standing Out in a Competitive Market: Strategies for Differentiation",
        description:
            "Discover how to build a distinctive brand presence with modern marketing tools and techniques that capture audience attention.",
        date: "May 18, 2025",
        comments: 42,
        image: blogListImg3,
        clientImage: client3,
        author: "Sarah Caine",
        shape: shape1,
        link: "/blog-details",
    },
    {
        id: 4,
        title: "Future of AI in Marketing: How Machine Learning is Changing Everything",
        description:
            "AI-driven marketing is the future. Learn how automation and predictive analytics can transform audience engagement.",
        date: "June 10, 2025",
        comments: 21,
        image: blogImg1,
        clientImage: client4,
        author: "Smith Jhon",
        shape: shape1,
        link: "/blog-details",
    },
];



export const blogCarouselData: BlogCarouselItem[] = [
    {
        id: 1,
        title: "Top Strategies for Effective Time Management",
        description:
            "Discover actionable tips and techniques to enhance your productivity and manage your",
        image: blogCarouselImg1,
        userImage: userImg1,
        userName: "Michael Johnson",
        date: "August 15, 2025",
        tags: ["Digital", "Technology"],
        link: "/blog-list",
    },
    {
        id: 2,
        title: "The Future of Technology: Emerging Trends to Watch in 2025",
        description:
            "Explore the latest technology innovations shaping the future and how they’ll impact everyday life.",
        image: blogCarouselImg2,
        userImage: userImg2,
        userName: "Michael Johnson",
        date: "December 5, 2023",
        tags: ["Digital", "Technology"],
        link: "/blog-list",
    },
    {
        id: 3,
        title: "Healthy Eating Made Simple: Quick and Nutritious Recipes for Busy Lives",
        description:
            "Practical recipes designed for fast-paced lifestyles — nutritious, delicious,",
        image: blogCarouselImg3,
        userImage: userImg3,
        userName: "Michael Johnson",
        date: "June 22, 2025",
        tags: ["Health", "Lifestyle"],
        link: "/blog-list",
    },
    {
        id: 4,
        title: "Healthy Eating Made Simple: Quick and Nutritious Recipes for Busy Lives",
        description:
            "Practical recipes designed for fast-paced lifestyles — nutritious, delicious,",
        image: blogCarouselImg3,
        userImage: userImg3,
        userName: "Michael Johnson",
        date: "June 22, 2025",
        tags: ["Health", "Lifestyle"],
        link: "/blog-list",
    },
];
