import { createBrowserRouter } from "react-router";
import App from "../../App";
import HomeTwo from "../../pages/home-two/HomeTwo";
import About from "../../pages/about/About";
import Clients from "../../pages/clients/Clients";
import Team from "../../pages/team/Team";
import TeamCarousel from "../../pages/team-carousel/TeamCarousel";
import TeamDetails from "../../pages/team-details/TeamDetails";
import Portfolio from "../../pages/portfolio/Portfolio";
import PortfolioDetails from "../../pages/portfolio-details/PortfolioDetails";
import Testimonial from "../../pages/testimonial/Testimonial";
import TestimonialCarousel from "../../pages/testimonial-carousel/TestimonialCarousel";
import Pricing from "../../pages/pricing/Pricing";
import Gallery from "../../pages/gallery/Gallery";
import Faq from "../../pages/faq/Faq";
import Error from "../../pages/error/Error";
import Comming from "../../pages/comming-soon/Comming";
import Service from "../../pages/service/Service";
import CorporateLegal from "../../pages/corporate-legal/CorporateLegal";
import Contract from "../../pages/contract/Contract";
import InvestmentLegal from "../../pages/investment-legal/InvestmentLegal";
import DigitalLegal from "../../pages/digital-legal/DigitalLegal";
import Contact from "../../pages/contact/Contact";
import SignUp from "../../pages/sign-up/SignUp";
import Login from "../../pages/login/Login";
import Events from "../../pages/events/Events";
import Blog from "../../pages/blog/Blog";
import BlogCarousel from "../../pages/blog/BlogCarousel";
import BlogList from "../../pages/blog/BlogList";
import BlogDetails from "../../pages/blog/BlogDetails";

const ROUTER = createBrowserRouter([
   {
      path: "/",
      element: <App />,
      errorElement: <Error />,
      children: [
         {
            path: "/",
            element: <HomeTwo />
         },
         {
            path: 'about',
            element: <About />
         },
         {
            path: 'clients',
            element: <Clients />
         },
         {
            path: 'team',
            element: <Team />
         },
         {
            path: 'team-carousel',
            element: <TeamCarousel />
         },
         {
            path: 'team-details',
            element: <TeamDetails />
         },
         {
            path: 'portfolio',
            element: <Portfolio />
         },
         {
            path: 'portfolio-details',
            element: <PortfolioDetails />
         },
         {
            path: 'testimonials',
            element: <Testimonial />
         },
         {
            path: 'testimonial-carousel',
            element: <TestimonialCarousel />
         },
         {
            path: 'pricing',
            element: <Pricing />
         },
         {
            path: 'gallery',
            element: <Gallery />
         },
         {
            path: 'faq',
            element: <Faq />
         },
         {
            path: '404',
            element: <Error />
         },
         {
            path: 'coming-soon',
            element: <Comming />
         },
         {
            path: "services",
            element: <Service />
         },
         {
            path: "corporate-legal",
            element: <CorporateLegal />
         },
         {
            path: "contract",
            element: <Contract />
         },
         {
            path: "investment-legal",
            element: <InvestmentLegal />
         },
         {
            path: "digital-legal",
            element: <DigitalLegal />
         },
         {
            path: "sign-up",
            element: <SignUp />
         },
         {
            path: "login",
            element: <Login />
         },
         {
            path: "events",
            element: <Events />
         },
         {
            path: "blog",
            element: <Blog />
         },
         {
            path: "blog-carousel",
            element: <BlogCarousel />
         },
         {
            path: "blog-list",
            element: <BlogList />
         },
         {
            path: "blog-details",
            element: <BlogDetails />
         },
         {
            path: "contact",
            element: <Contact />
         },
      ]
   }
])

export default ROUTER;