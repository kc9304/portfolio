export interface ProjectType {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  categories: string[];
  liveUrl: string;
  repoUrl: string;
}

// Available categories for filtering
export const categories = ['web',];

export const projects: ProjectType[] = [
{
  id: 2,
  title: 'Medical Consultancy',
  description: 'A web application for booking doctor consultations, managing appointments, and providing healthcare services online.',
image: 'https://cdn-icons-png.flaticon.com/512/2966/2966487.png', // medical consultancy logo

  technologies: ['React.js', 'Spring Boot'],
  categories: ['web'],
  liveUrl: 'https://github.com/kc9304/medical_3', // replace with live deployment link if available
  repoUrl: 'https://github.com/kc9304/medical_3',
},
  {
    id: 4,
    
  title: 'Book Store',
  description: 'A web application for managing and purchasing books online.',
  image: 'https://ik.imagekit.io/kkc9304/Screenshot%20(141).png?updatedAt=1758195629809', // local logo inside your assets folder
  technologies: ['Django', 'PostgreSQL'],
  categories: ['web'],
  liveUrl: 'https://github.com/kc9304/Bookstore', // replace with your actual repo/live link
  repoUrl: 'https://github.com/kc9304/Bookstore',


  },
   {
    id: 2,
    title: 'Airline Reservation System',
    description: 'A React-based system for seamless flight booking and management.',
    image: 'https://ik.imagekit.io/avpe74sdx/airlogo.png?updatedAt=1748787037417',
    technologies: ['React.js', 'Node.js', 'Express', 'MongoDB'],
    categories: ['web'],
    liveUrl: 'https://github.com/kc9304/Airline_react',
    repoUrl: 'https://github.com/kc9304/Airline_react',
  },
   
 
  
 
];