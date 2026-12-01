import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Me</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/skills-education">Skills and Education</Link></li>
                <li><Link to="/work-experience">Work Experience</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;