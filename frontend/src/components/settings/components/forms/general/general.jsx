import { Button, Form } from "react-bootstrap";
import { Col, Row } from "../../../../../utils/style_components";
import React from "react";
import { useAuth } from "../../../../../hooks";
import { About, Versions } from "./components";

export const General = () => {
    const [validated, setValidated] = React.useState(false);
    const [versions, showVersions] = React.useState(false);
    const [about, showAbout] = React.useState(false);
    const [popup, showPopup] = React.useState(false);
    const [values, setValues] = React.useState({});
    const auth = useAuth();

    const handleSubmit = async (event) => {
        const form = event.currentTarget;
        console.log(values)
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
            }).catch((err) => console.log(err.error));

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

    const handleChecks = (event) => {
        const name = event.target.name;
        const value = event.target.checked;
        setValues(currentValues => ({ ...currentValues, [name]: value }));
    }

    return (
        <Row style={{
            gridTemplateColumns: '100%',
            //gridTemplateRows: 'max-content 1fr',
            height: '100%',
            justifyContent: 'left',
            paddingLeft: '5vw'
        }}>
            <p className="fw-boldest fs-3" style={{ width: 'max-content' }}>Configuracion General</p>
            <p className="fw-boldest fs-3" style={{ width: 'max-content', color: '#0000004d' }}>General</p>
            <Form noValidate validated={validated}>
                <Form.Group as={Row} style={{
                    gridTemplateColumns: 'max-content 1fr max-content',
                    paddingRight: '5vw',
                    paddingBottom: '1vh',
                    paddingTop: '1vh'
                }}
                    controlId="formBasicSwitch">
                    <Form.Label className="fw-boldest fs-5">Locacion Multiple</Form.Label><div />
                    <Form.Switch
                        name="multilocation"
                        onChange={handleChecks}
                    />
                </Form.Group>

                <Form.Group as={Row} style={{
                    gridTemplateColumns: 'max-content 1fr max-content',
                    paddingRight: '5vw',
                    paddingBottom: '1vh',
                    paddingTop: '1vh'
                }}
                    controlId="formBasicSwitch">
                    <Form.Label className="fw-boldest fs-5">Idioma</Form.Label><div />
                    <Form.Select style={{
                        width: '20vw'
                    }}
                        name="language"
                        onChange={handleValues}
                    >
                        <option>Espanol</option>
                        <option>English</option>
                        <option>Français</option>
                        <option>Deutsch</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Row} style={{
                    gridTemplateColumns: 'max-content 1fr max-content',
                    paddingRight: '5vw',
                    paddingBottom: '1vh',
                    paddingTop: '1vh'
                }}
                    controlId="formBasicSwitch">
                    <Form.Label className="fw-boldest fs-5">Zona Horaria</Form.Label><div />
                    <Form.Select style={{
                        width: '20vw'
                    }}
                        name="timezone"
                        onChange={handleValues}
                    >
                        <option value='-5'>GMT - 05:00 | Mexico City</option>
                        <option value='-4'>GMT - 04:00 | Other</option>
                        <option value='-3'>GMT - 03:00 | Other</option>
                        <option value='-2'>GMT - 02:00 | Other</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group as={Row} style={{
                    gridTemplateColumns: 'max-content 1fr max-content',
                    paddingRight: '5vw',
                    paddingBottom: '1vh',
                    paddingTop: '1vh'
                }}
                    controlId="formBasicSwitch">
                    <Form.Label className="fw-boldest fs-5">Medida</Form.Label><div />
                    <Form.Select style={{
                        width: '20vw'
                    }}
                        name="temperatureunit"
                        onChange={handleValues}
                    >
                        <option>Celsius</option>
                        <option>Farenheit</option>
                        <option>Kelvin</option>
                    </Form.Select>
                </Form.Group>
                <Col style={{ justifyContent: 'right', paddingRight: '5vw', marginRight: '0' }}>
                    <Button variant="primary" onClick={handleSubmit} style={{
                        width: '20vw'
                    }}>
                        <p className="my-1">Guardar</p>
                    </Button>
                </Col>
            </Form>

            <div className="my-4" />
            <p className="fw-boldest fs-3" style={{ width: 'max-content', color: '#0000004d' }}>Acerca de</p>
            <Row role='button' onClick={() => console.log('Version')} style={{
                gridTemplateColumns: 'max-content 1fr max-content max-content',
                paddingRight: '5vw',
                paddingBottom: '1vh',
                paddingTop: '1vh'
            }}>
                <p className="fw-boldest fs-5">Versiones</p><div />
                <p className="fw-boldest fs-5 px-4">{'V.1.0.0'}</p>
                <p className="fw-boldest fs-5" style={{ color: '#0000004d' }}>{'>'}</p>
            </Row>

            <div className="my-4" />
            <p className="fw-boldest fs-3" style={{ width: 'max-content', color: '#0000004d' }}>Cuenta</p>
            <Row role='button' onClick={() => console.log('Bye bye')} style={{
                gridTemplateColumns: 'max-content 1fr max-content',
                paddingRight: '5vw',
                paddingBottom: '1vh',
                paddingTop: '1vh'
            }}>
                <p className="fw-boldest fs-5">Eliminar Cuenta</p><div />
                <p className="fw-boldest fs-5" style={{ color: '#0000004d' }}>{'>'}</p>
            </Row>
            <div className="my-4" />
            <Versions />
            <About />
        </Row>
    )
}