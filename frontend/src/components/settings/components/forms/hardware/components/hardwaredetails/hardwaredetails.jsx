import { Button, Form } from "react-bootstrap"
import { Col, Row, Icon, SlideInPanel, TextBlock } from "../../../../../../../utils/style_components"
import React from "react";
import { useAuth } from "../../../../../../../hooks";


export const HardwareDetails = ({ details, setDetails }) => {
    const [validated, setValidated] = React.useState(false);
    const [values, setValues] = React.useState({});
    const auth = useAuth();

    const handleSubmit = async (event) => {
        const form = event.currentTarget;
        console.log(values);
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
            }).catch((err) => err);

            const response = await resPromise
                .json()
                .then((res) => res.data)
                .catch((err) => err.error);

            response && console.log(response);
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
        <SlideInPanel data={details} style={{ left: '31rem' }}>{
            details &&
            <Row width="100%" style={{ gridTemplateColumns: '100%' }}>
                <Col id="breadcrumbs">
                    <Row className='w-100'>
                        <Col width="max-content">
                            <Button onClick={() => setDetails(false)} className="border-0 bg-transparent text-black">
                                <TextBlock>
                                    <p className="fw-bold d-inline fs-2">&lt;</p>
                                    <p className="fw-bold d-inline fs-3 px-3">Equipos</p>
                                </TextBlock>
                            </Button>
                        </Col>
                        <Col width="1fr" />
                        <Col width='max-content'>
                            <Icon>edit</Icon>
                        </Col>
                    </Row>
                </Col>
                <Col id="name" className='my-1'>
                    <Row>
                        <Col width='max-content'>
                            <p className="fs-3">Equipo {details.sn}</p>
                        </Col>
                        <Col width='1fr' />
                    </Row>
                </Col>

                <Col id='form'>
                    <Form as={Row} style={{ gridTemplateColumns: '100%' }} noValidate validated={validated}>
                        <TextBlock style={{ justifyContent: 'left', color: '#0000004d' }}>Caracteristicas tecnicas</TextBlock>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Marca</Form.Label>
                                <Form.Control
                                    name="brand"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Modelo</Form.Label>
                                <Form.Control
                                    name="model"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                        </Row>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Tipo de refrigerador</Form.Label>
                                <Form.Control
                                    name="type"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Dispositivo vinculado</Form.Label>
                                <Form.Control
                                    name="vinculated_device"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                        </Row><div className="my-4" />

                        <TextBlock style={{ justifyContent: 'left', color: '#0000004d' }}>Informacion Adicional</TextBlock>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Fecha de adquisicion</Form.Label>
                                <Form.Control
                                    name="registration_date"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>

                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Proveedor</Form.Label>
                                <Form.Control
                                    name="provider"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                        </Row>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Estado del equipo</Form.Label>
                                <Form.Control
                                    name="status"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                            <div width='1fr' />
                        </Row>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Observaciones</Form.Label>
                                <Form.Control
                                    name="notes"
                                    onChange={handleValues}
                                    height='max-content'
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                        </Row><div className="my-4" />

                        <TextBlock style={{ justifyContent: 'left', color: '#0000004d' }}>Organizacion de niveles</TextBlock>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Nivel 1 - Area</Form.Label>
                                <Form.Control
                                    name="l1"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>

                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '1vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Nivel 2 - Establecimiento</Form.Label>
                                <Form.Control
                                    name="l2"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                        </Row><div className="my-4" />

                        <Col id='save_button' style={{ justifyContent: 'right', paddingRight: '5vw', marginRight: '0' }}>
                            <Button variant="primary" onClick={handleSubmit} style={{
                                width: '15vw'
                            }}>
                                <p className="my-1">Guardar</p>
                            </Button>
                        </Col>
                    </Form>
                </Col>
            </Row>
        }</SlideInPanel>
    )
}