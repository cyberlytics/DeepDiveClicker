import './Ocean.css';

interface OceanProps {
    children: React.ReactNode;
}

const Ocean: React.FC<OceanProps> = ({ children }) => {
    return (
        <div className="ocean">
            {children}
        </div>
    );
}

export default Ocean;