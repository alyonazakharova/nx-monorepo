import { LucideIcon } from "lucide-react";

interface ButtonProps {
    icon: LucideIcon,
    text: string
    onClick: () => void;
}
export default function AnimatedButton({
    icon: Icon,
    text,
    onClick
}: ButtonProps) {
    return (
        <button
            className="btn btn-dark btn-sm px-4 py-3 border-0"
            style={{
                borderRadius: '12px',
                transition: 'all 0.2s ease'
            }}
            onClick={onClick}
            onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.opacity = '0.9';
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.opacity = '1';
            }}
        >
            <Icon size={18} className="me-2" style={{ marginTop: '-2px' }} />
            {text}
        </button>
    );
}