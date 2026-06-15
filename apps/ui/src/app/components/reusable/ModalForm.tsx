import { ReactNode } from "react";
import { Button, Form } from "react-bootstrap";

interface Props {
    header: string,
    submitButtonText: string,
    error: string | null,
    loading: boolean,
    onSubmit: (e: React.FormEvent) => void,
    onClose: () => void,
    children: ReactNode
}

export default function ModalForm({ header, submitButtonText, error, loading, onSubmit, onClose, children }: Props) {
    return (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content" style={{ backgroundColor: '#495057', border: 'none' }}>
                    <div className="modal-header" style={{ borderBottom: '1px solid #6c757d' }}>
                        <h5 className="modal-title text-white">{header}</h5>
                        <button
                            type="button"
                            className="btn-close btn-close-white"
                            onClick={onClose}
                            disabled={loading}
                        />
                    </div>

                    <Form onSubmit={onSubmit}>
                        <div className="modal-body">
                            {(error) && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}
                            {children}
                        </div>

                        <div className="modal-footer" style={{ borderTop: '1px solid #6c757d' }}>
                            <Button
                                variant="primary"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Processing...
                                    </>
                                ) : (
                                    submitButtonText
                                )}
                            </Button>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
}