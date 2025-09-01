import { Button, Form } from "react-bootstrap"
import { Col, Row, Icon, SlideInPanel, TextBlock } from "../../../../../../../utils/style_components"
import React from "react";
import { useAuth } from "../../../../../../../hooks";
import { Slider } from 'radix-ui';
import './styles.css';


export const DeviceDetails = ({ details, setDetails }) => {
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

    const handleSlider = (values) => {
        const name = 'temperature_range';
        const value = values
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
                                    <p className="fw-bold d-inline fs-3 px-3">Dispositivos</p>
                                </TextBlock>
                            </Button>
                        </Col>
                        <Col width="1fr" />
                        <Col width='max-content'>
                            <Icon>edit</Icon>
                        </Col>
                    </Row>
                </Col>
                <Col id="name" className='my-5'>
                    <Row>
                        <Col width='max-content'>
                            <p className="fs-3">{details.name}</p>
                        </Col>
                        <Col width='1fr' />
                    </Row>
                </Col>
                <Col id='form'>
                    <Form as={Row} style={{ gridTemplateColumns: '100%' }} noValidate validated={validated}>
                        <TextBlock style={{ justifyContent: 'left', color: '#0000004d' }}>Vinculacion</TextBlock>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Equipo Vinculado</Form.Label>
                                <Form.Control
                                    name="vinculated_hardware"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                            <div width='1fr' />
                        </Row><div className="my-3" />


                        <TextBlock style={{ justifyContent: 'left', color: '#0000004d' }}>Informacion General</TextBlock>
                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Bateria</Form.Label>
                                <Form.Control
                                    name="battery"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>

                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Segnal</Form.Label>
                                <Form.Control
                                    name="signal"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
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
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Equipo Asignado</Form.Label>
                                <Form.Control
                                    name="assigned_hardware"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Medidas</Form.Label>
                                <Form.Control
                                    name="measurements"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                        </Row>

                        <Row>
                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Rango de temperatura operativa</Form.Label>
                                <Slider.Root
                                    name='temperature_range'
                                    onValueChange={handleSlider}
                                    className="SliderRoot"
                                    defaultValue={[25, 75]}
                                    min={0} max={100}
                                    step={1}
                                    minStepsBetweenThumbs={1}>
                                    <Slider.Track className="SliderTrack">
                                        <Slider.Range className="SliderRange" />
                                    </Slider.Track>
                                    <Slider.Thumb className="SliderThumb" aria-label="Min" />
                                    <Slider.Thumb className="SliderThumb" aria-label="Max" />
                                </Slider.Root>
                            </Form.Group>

                            <Form.Group width='1fr' as={Row} style={{
                                gridTemplateColumns: '100%',
                                paddingRight: '5vw',
                                paddingBottom: '1vh',
                                paddingTop: '1vh',
                            }}
                                controlId="formBasicSwitch">
                                <Form.Label style={{ justifySelf: "left" }}>Funcion de alarma de retardo</Form.Label>
                                <Form.Control
                                    name="alert_function"
                                    onChange={handleValues}
                                    placeholder={`${' -'.repeat(15)}`}
                                />
                            </Form.Group>
                        </Row>


                        <Col style={{ justifyContent: 'right', paddingRight: '5vw', marginRight: '0' }}>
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