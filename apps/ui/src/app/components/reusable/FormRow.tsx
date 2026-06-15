import { ReactNode } from "react";
import { Col, Row } from "react-bootstrap";

interface Props {
    children: [ReactNode, ReactNode],
}
export default function FormRow({
    children
}: Props) {
    return (
        <Row>
            <Col md={6}>{children[0]}</Col>
            <Col md={6}>{children[1]}</Col>
        </Row>
    );
}