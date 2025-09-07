import React from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

export default function Exercise02() {
    return (
        <div>
            <InputGroup size="lg">
                <Form.Control
                    placeholder='Input cỡ lớn'
                />
            </InputGroup>
            <br />
            <InputGroup>
                <Form.Control
                    placeholder='Input cỡ trung bình'
                />
            </InputGroup>
            <br />
            <InputGroup size="sm">
                <Form.Control
                    placeholder='Input cỡ bé'
                />
            </InputGroup>
            <br />
        </div>
    )
}
