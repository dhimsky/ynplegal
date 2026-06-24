import processShape1 from '../../assets/images/shapes/process-two-shape-1.png';
import processShape2 from '../../assets/images/shapes/process-two-shape-2.png';
import processIcon1 from '../../assets/images/icon/process-two-icon-1.png';
import processIcon2 from '../../assets/images/icon/process-two-icon-2.png';
import processIcon3 from '../../assets/images/icon/process-two-icon-3.png';
import processIcon4 from '../../assets/images/icon/process-two-icon-4.png';
import type { ProcessItem, ProcessStepThree } from './processType';



export const processData: ProcessItem[] = [
    {
        id: 1,
        title: 'Legal Assessment',
        description:
            'We analyze your business structure, risks, and legal needs to identify potential issues and opportunities.',
        icon: processIcon1,
        shape: processShape1,
        animation: 'fadeInLeft',
    },
    {
        id: 2,
        title: 'Strategy & Structuring',
        description:
            'We design legal strategies and frameworks tailored to your business, ensuring compliance and scalability.',
        icon: processIcon2,
        shape: processShape2,
        animation: 'fadeInRight',
    },
    {
        id: 3,
        title: 'Execution & Documentation',
        description:
            'We draft, review, and implement all necessary legal documents, contracts, and agreements.',
        icon: processIcon3,
        shape: processShape1,
        animation: 'fadeInLeft',
    },
    {
        id: 4,
        title: 'Ongoing Advisory',
        description:
            'We provide continuous legal support to help you adapt, stay compliant, and mitigate future risks.',
        icon: processIcon4,
        shape: processShape2,
        animation: 'fadeInRight',
    },
];


export const processSteps: ProcessStepThree[] = [
    {
        id: 1,
        icon: 'icon-information-technology',
        title: 'Choose A Service',
        text: 'Choose a Service: Like IT Support & Maintenance',
        delay: 200,
    },
    {
        id: 2,
        icon: 'icon-define',
        title: 'Define Requirements',
        text: 'Define Requirements: Like IT Support & Maintenance',
        delay: 300,
        reverse: true,
    },
    {
        id: 3,
        icon: 'icon-seminar',
        title: 'Request A Meeting',
        text: 'Request A Meeting: Like IT Support & Maintenance',
        delay: 400,
    },
    {
        id: 4,
        icon: 'icon-solution',
        title: 'Final Solution',
        text: 'Final Solution: Like IT Support & Maintenance',
        delay: 500,
        reverse: true,
    },
]