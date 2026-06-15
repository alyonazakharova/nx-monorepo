import { AlertTriangle, X } from 'lucide-react';
import { useEffect } from 'react';

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
    danger?: boolean;
}

export default function ConfirmModal({
    title,
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    onConfirm,
    onCancel,
    danger = false
}: ConfirmModalProps) {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center modal-backdrop-anim"
            style={{
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(4px)',
                zIndex: 9999
            }}
            onClick={onCancel}
        >
            <div
                className="bg-white position-relative modal-content-anim"
                style={{
                    width: '90%',
                    maxWidth: '400px',
                    borderRadius: '12px',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    className="btn btn-link position-absolute top-0 end-0 m-2 p-2 text-secondary"
                    onClick={onCancel}
                    style={{ textDecoration: 'none' }}
                >
                    <X size={20} />
                </button>

                {/* Icon */}
                <div className="text-center pt-4 pb-3">
                    <div
                        className="d-inline-flex align-items-center justify-content-center rounded-circle icon-anim"
                        style={{
                            width: '56px',
                            height: '56px',
                            backgroundColor: danger ? 'rgba(239, 68, 68, 0.1)' : 'rgba(102, 126, 234, 0.1)'
                        }}
                    >
                        <AlertTriangle
                            size={28}
                            style={{ color: danger ? '#ef4444' : '#667eea' }}
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="px-4 pb-4 text-center">
                    <h5 className="fw-bold mb-2" style={{ color: '#1a1a1a' }}>
                        {title}
                    </h5>
                    <p className="text-secondary mb-4" style={{ fontSize: '0.95rem' }}>
                        {message}
                    </p>

                    {/* Buttons */}
                    <div className="d-flex gap-2">
                        <button
                            className="btn btn-outline-secondary flex-fill py-2"
                            onClick={onCancel}
                            style={{
                                borderRadius: '8px',
                                fontWeight: '500',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            {cancelText}
                        </button>
                        <button
                            className={`btn ${danger ? 'btn-danger' : 'btn-dark'} flex-fill py-2`}
                            onClick={() => {
                                onConfirm();
                                onCancel();
                            }}
                            style={{
                                borderRadius: '8px',
                                fontWeight: '500',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>

                <style>{`
                    @keyframes modalBackdropFadeIn {
                        from {
                            opacity: 0;
                        }
                        to {
                            opacity: 1;
                        }
                    }

                    @keyframes modalSlideIn {
                        from {
                            opacity: 0;
                            transform: translateY(-30px) scale(0.9);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                        }
                    }

                    @keyframes iconPop {
                        0% {
                            opacity: 0;
                            transform: scale(0.5);
                        }
                        50% {
                            transform: scale(1.1);
                        }
                        100% {
                            opacity: 1;
                            transform: scale(1);
                        }
                    }

                    .modal-backdrop-anim {
                        animation: modalBackdropFadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    }

                    .modal-content-anim {
                        animation: modalSlideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                    }

                    .icon-anim {
                        animation: iconPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
                    }
                `}</style>
            </div>
        </div>
    );
}