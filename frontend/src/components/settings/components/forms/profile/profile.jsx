import React from "react";
import { Button, Form } from "react-bootstrap"
import { useAuth } from "../../../../../hooks";
import { Col, Row, TextBlock } from "../../../../../utils/style_components";

export const Profile = () => {
    const [validated, setValidated] = React.useState(false);
    const [values, setValues] = React.useState({});
    const auth = useAuth();

    const handleSubmit = async (event) => {
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            ///////////////////////////////////////////////////////////////////////////////////////////// Form Submit
            const resPromise = await fetch(`${auth.globalUrl.href}/user`, {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${auth.token}`,
                },
                body: JSON.stringify({ ...values, "otherParams": "...params" })
            });

            const response = await resPromise
                .json()
                .then((res) => res.data)
                .catch((err) => err.error);

            console.log(response)
            ///////////////////////////////////////////////////////////////////////////////////////////// Form Submit
        }
        setValidated(true);
    };

    const handleValues = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setValues(currentValues => ({ ...currentValues, [name]: value }));
    }

    return (
        <Row style={{
            gridTemplateColumns: '100%',
            gridTemplateRows: 'max-content 5% max-content 1fr',
            height: '100%',
            padding: '0 5vw'

        }}>
            <Row style={{ justifyContent: 'left' }}>
                <Col>
                    <TextBlock round={true} style={{ width: '9vw', maxWidth: '9vw', fontSize: '3vw' }}>{
                        auth.user ?
                            auth.user.username.slice(0, 2).toUpperCase()
                            :
                            "..."
                    }</TextBlock>
                </Col>
                <Col>
                    <TextBlock className="m-0 fw-bold fs-2" style={{ justifyContent: 'left' }}>{
                        auth.user ?
                            auth.user.username
                            :
                            "..."
                    }</TextBlock>
                    <TextBlock className="m-0 fw-bold fs-5" style={{ justifyContent: 'left', color: '#0000008d' }}>{
                        auth.user.nickname || "..."
                    }</TextBlock>
                </Col>
            </Row>
            <div />
            <TextBlock style={{ textAlign: 'left', color: '#0000008d' }}>Informacion General</TextBlock>
            <Form noValidate validated={validated}>
                <Row>
                    <Col width='1fr'>
                        <Form.Group className="mb-3 py-3 text-start" controlId="formBasicEmail">
                            <Form.Label className="mx-3">Correo Electronico</Form.Label>
                            <Form.Control
                                name="username"
                                onChange={handleValues}
                                className='flex-fill rounded-pill'
                                type="email"
                                placeholder=" nombre.apellido o nombre.apellido@gmail.com"
                                required />
                        </Form.Group>
                        <Form.Group className="mb-3 text-start" controlId="formBasicPassword">
                            <Form.Label className="mx-3">Contraseña</Form.Label>
                            <Form.Control
                                name="password"
                                onChange={handleValues}
                                className="flex-fill rounded-pill"
                                type="password"
                                placeholder=" **********"
                                required />
                        </Form.Group>
                    </Col>
                    <Col width='1fr'>
                        <Form.Group className="my-3 text-start" controlId="formBasicTextbox">
                            <Form.Label className="mx-3">Usuario</Form.Label>
                            <Form.Control
                                name="user"
                                onChange={handleValues}
                                className="flex-fill rounded-pill"
                                type="text"
                                placeholder=" nombre.usuario"
                                required />
                        </Form.Group>
                        <div className="m-5" />
                    </Col>
                </Row>
                <Col style={{ justifyContent: 'right' }}>
                    <Button variant="primary" onClick={handleSubmit} style={{
                        width: 'max-content'
                    }}>
                        <p className="my-1 mx-2">Guardar</p>
                    </Button>
                </Col>
            </Form>
        </Row>
    )
}
