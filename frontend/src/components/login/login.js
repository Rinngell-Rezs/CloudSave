import { Button, Card, Container, Form } from 'react-bootstrap';
import React from 'react';
import "./login.css";
import { useAuth } from '../../hooks';
import { TextBlock, Icon, Row } from '../../utils/style_components';


const Login = ({ isMobile }) => {
    const [validated, setValidated] = React.useState(false);
    const [values, setValues] = React.useState({});
    const [register, setRegister] = React.useState(false);
    const auth = useAuth();

    const handleSubmit = (event) => {
        const form = event.currentTarget;
        event.preventDefault();
        event.stopPropagation();

        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            if (register) {
                auth.signupAction(values).then(success => {
                    if (success) {
                        auth.loginAction(values)
                    }
                })
            } else {
                auth.loginAction(values)
            }
        }

        setValidated(true);
    };

    const handleValues = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setValues(currentValues => ({ ...currentValues, [name]: value }));
    }

    return (
        <Container>
            <Card className='shadow login-card'
                style={
                    isMobile ?
                        {
                            width: "75vw",
                            height: "max-content"
                        }
                        :
                        {
                            width: "50vh",
                            height: "max-content",
                            fontSize: "1.7vw",
                        }
                }>
                <Card.Body className='p-3'>
                    <Row>
                        <div width='1fr' />
                        <TextBlock width='max-content' style={{ fontSize: "3vw" }} className="App-logo m-2 p-5" alt="logo">
                            <p width='max-content'><Icon style={{ fontSize: "150%", }}>cloud_download</Icon></p>
                            <div width='max-content'>CloudSave</div>
                        </TextBlock>
                        <div width='1fr' />
                    </Row>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <Form.Group className="mb-3 py-3 text-start" controlId="formUsername">
                            <Form.Label>Nombre de Usuario</Form.Label>
                            <Form.Control
                                name="username"
                                onChange={handleValues}
                                className='flex-fill rounded-pill'
                                type="string"
                                placeholder="Nombre de Usuario"
                                required />
                        </Form.Group>
                        <Form.Group className="mb-3 text-start" controlId="formBasicPassword">
                            <Form.Label>Contraseña</Form.Label>
                            <Form.Control
                                name="password"
                                onChange={handleValues}
                                className="flex-fill rounded-pill"
                                type="password"
                                placeholder=" **********"
                                required />
                        </Form.Group>
                        {
                            auth.error ?
                                <div>
                                    <p className='text-danger'>{auth.error}</p>
                                </div>
                                :
                                null
                        }

                        <Form.Group className="my-3 text-start" controlId="formBasicCheckbox">
                            <Form.Check
                                type="checkbox"
                                onChange={handleValues}
                                label="No soy un robot."
                                feedback="Por favor comprueba que no eres un robot."
                                feedbackType='invalid'
                                required />
                        </Form.Group>
                        <Button variant="primary" type="submit" className='my-2'>
                            {register ? "Registrarse" : "Iniciar Sesion"}
                        </Button>
                        <div>
                            <Form.Text>{register ? "¿Ya estás registrado?" : "¿No tienes una cuenta?"}</Form.Text>{" "}<Form.Text role='button' onClick={() => setRegister(!register)} className='App-link'>{register ? "Inicia Sesión" : "Crea una nueva"}</Form.Text>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export { Login };
