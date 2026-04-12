import {
  Briefcase,
  Code,
  Download,
  FileText,
  Home,
  Linkedin,
  Mail,
} from 'lucide-react'

export const sidebarSections = {
  favorites: [
    { id: 'about', label: 'About', icon: Home, path: '/about' },
    { id: 'expertise', label: 'Expertise', icon: Code, path: '/expertise' },
    { id: 'projects', label: 'Projects', icon: Briefcase, path: '/projects' },
    { id: 'contact', label: 'Contact', icon: Mail, path: '/contact' },
    { id: 'blog', label: 'Blog', icon: FileText, path: '/blog' },
  ],
  quick: [
    { id: 'resume', label: 'Resume.pdf', icon: Download, href: '/Yatheesh_Konduru_Resume.pdf', download: true },
    { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/yatheeshkonduru/', external: true },
    { id: 'email', label: 'Email', icon: Mail, href: 'mailto:yatheesh.konduru@outlook.com', external: true },
  ],
}
