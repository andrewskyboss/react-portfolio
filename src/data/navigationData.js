export const navLinks = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'about', label: 'About', path: '/about' },
    {
        id: 'projects',
        label: 'Projects',
        // path: '/projects', // Optional parent route; clicking can either navigate or toggle dropdown
        children: [
            { id: 'project-one', label: 'Project One', path: '/projects/project-one' },
            { id: 'project-two', label: 'Project Two', path: '/projects/project-two' }
            // { id: 'project-three', label: 'Project Three', path: '/projects/project-three' }
        ]
    },
    { id: 'contact', label: 'Contact', path: '/contact' }
    // { id: 'test', label: 'Test', path: '/test' }
];