interface CustomTooltipProps {
    show: boolean;
    message?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ show, message = 'Скопировано!' }) => {
    if (!show) return null;

    return (
        <div
            className="position-absolute bg-success text-white px-3 py-2 rounded shadow-sm"
            style={{
                top: '-40px',
                left: '50%',
                transform: 'translateX(-50%)',
                whiteSpace: 'nowrap',
                zIndex: 1050,
                fontSize: '0.875rem',
            }}
        >
            <i className="bi bi-check-circle me-1"></i>
            {message}
            <div
                className="position-absolute"
                style={{
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    borderLeft: '6px solid transparent',
                    borderRight: '6px solid transparent',
                    borderTop: '6px solid var(--bs-success)',
                }}
            />
        </div>
    );
};

export default CustomTooltip;
