import { Form } from "react-bootstrap";

interface Props {
    required?: boolean,
    label: string,
    placeholder: string,
    value: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (e: any) => void,
    disabled: boolean,
    rows?: number
}

export default function FormInput({
    required = false, label, placeholder, value, rows, onChange, disabled
}: Props) {
    return (
        <Form.Group className="mb-3">
            <Form.Label className="text-white">
                {label} {required && <span className="text-danger">*</span>}
            </Form.Label>
            <Form.Control
                as="textarea"
                rows={rows || 1}
                value={value}
                onChange={onChange}
                required
                disabled={disabled}
                placeholder={placeholder}
                style={{ backgroundColor: '#3a4047', color: 'white', border: '1px solid #6c757d' }}
            />
        </Form.Group>
    );
}