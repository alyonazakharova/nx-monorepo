import { Form } from "react-bootstrap";

interface Props {
    text: string
}

export default function RequiredFieldLabel({
    text,
}: Props) {
    return (
        <Form.Label className="text-white">
            {text} <span className="text-danger">*</span>
        </Form.Label>
    );
}