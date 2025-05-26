interface FishProps {
    id: number;
    top: number;
    left: number;
    image: string;
}

const Fish: React.FC<FishProps> = ({
    top,
    left,
    image
}) => {


    return (<img
        src={image}
        alt="fish"
        style={{
            position: 'absolute',
            left: `${left}px`,
            top: `${top}px`,
            width: '60px',
            height: 'auto',
            pointerEvents: 'auto',
            cursor: 'pointer',
        }}
    />);
}

export default Fish;