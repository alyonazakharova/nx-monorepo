import { LucideIcon } from 'lucide-react';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { useState } from 'react';
import ConfirmModal from '../ConfirmModal';

type IconButtonProps = {
    icon: LucideIcon;
    tooltipText: string;
    onClick: () => void;
    danger?: boolean;
    size?: 's' | 'm';
    confirmModal?: {
        message: string
    };
};

export default function IconButton({
    icon: Icon,
    tooltipText,
    onClick,
    size,
    danger,
    confirmModal
}: IconButtonProps) {
    const [showConfirm, setShowConfirm] = useState(false);
    const isSmol = size === 's';
    const className = `${isSmol ? 'me-1' : 'me-2'} ${danger ? 'danger-icon' : 'icon-with-hover'}`;

    const handleClick = () => {
        if (confirmModal) {
            setShowConfirm(true);
        } else {
            onClick();
        }
    };

    const handleConfirm = () => {
        onClick();
        setShowConfirm(false);
    };

    return (
        <>
            <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip style={{ fontSize: '0.75rem' }}>{tooltipText}</Tooltip>}
            >
                <Icon
                    onClick={handleClick}
                    size={isSmol ? 15 : undefined}
                    className={className}
                    style={{
                        color: 'white',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                        cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = danger ? '#ef4444' : '#0d6efd'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
                />
            </OverlayTrigger>

            {showConfirm && confirmModal && (
                <ConfirmModal
                    title='Подтвердите действие'
                    message={confirmModal.message}
                    confirmText='Да'
                    cancelText='Нет'
                    danger={danger}
                    onConfirm={handleConfirm}
                    onCancel={() => setShowConfirm(false)}
                />
            )}
        </>
    );
}