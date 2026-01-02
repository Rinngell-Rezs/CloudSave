import { Col, Row, Icon, TextBlock } from './../../../../../utils/style_components';
import { Accordion, Button, Card } from 'react-bootstrap';
import React from 'react';
import { HardwareDetails } from './components';

const demoHardware = [
    {
        floor: '1',
        level: ('room', 'A100'),
        sn: '#000001',
        brand: '',
        model: '',
        type: '',
        vinculated_device: '',
        registration_date: '',
        provider: '',
        status: '',
        notes: '',
        l1: ('area', ''),
        l2: ('stablishment', ''),

    },
    {
        floor: '2',
        level: ('room', 'A101'),
        sn: '#000002',
        brand: '',
        model: '',
        type: '',
        vinculated_device: '',
        registration_date: '',
        provider: '',
        status: '',
        notes: '',
        l1: ('area', ''),
        l2: ('stablishment', ''),

    },
]

const HardwareAccordion = ({ label, children, className, ...kwargs }) => {
    return (
        <Accordion defaultActiveKey="1" className={`border border-round bg-transparent my-3 ${className}`}  {...kwargs}>
            <Accordion.Item eventKey='0' className='border-0 bg-transparent'>
                <Accordion.Button as={Row} className='border-0 p-0'>
                    <TextBlock width='max-content' className='mx-2 px-2'>{label}</TextBlock>
                    <Col width='1fr' />
                    <Accordion.Button width='max-content'>
                        <Icon>arrow_drop_down</Icon>
                    </Accordion.Button>
                </Accordion.Button>
                <hr style={{
                    width: '97%',
                    justifySelf: 'center',
                    margin: '-1px 1vw',
                    padding: '0',
                    height: '0',
                    color: '#b2b2b2'
                }} />
                <Accordion.Body className='border-0' as={Row}>
                    {children}
                </Accordion.Body>
            </Accordion.Item>
        </Accordion>
    )
}

export const Hardware = () => {
    const [details, setDetails] = React.useState(false)

    return (
        <Row style={{ width: '100%', height: '100%', gridTemplateColumns: '100%', gridTemplateRows: 'max-content 1fr', padding: '5vw' }}>
            <Row style={{ padding: '0 5vw' }}>
                <Col>
                    <p className="fs-3">Equipos</p>
                </Col>
                <Col width='1fr' />
                <Col>
                    <Button>
                        <p className="d-inline px-2 fs-4" >+</p>
                        <p className="d-inline fs-5">Agregar equipo</p>
                    </Button>
                </Col>
            </Row>
            <Row style={{ width: '100%', height: 'max-content', gridTemplateColumns: '100%', padding: '0 5vw' }}>
                {
                    [...new Set(demoHardware.map(hw => hw.floor))].map(
                        floor => (
                            <HardwareAccordion label={`Piso ${floor}`}>{
                                demoHardware.filter(hw => hw.floor === floor).map(
                                    hardware => (
                                        <Card role='button'
                                            onClick={() => setDetails(hardware)}
                                            className='border-round mx-2 my-1'
                                            key={JSON.stringify(hardware)}>
                                            <Card.Title as={TextBlock} className='px-3'>
                                                <Icon>kitchen</Icon>
                                                {hardware.sn}
                                            </Card.Title>
                                            <hr className='mx-2 my-0' />
                                            <Card.Body as={TextBlock}>
                                                {hardware.level}
                                            </Card.Body>
                                        </Card>
                                    )
                                )
                            }</HardwareAccordion>
                        )
                    )
                }
            </Row>
            <HardwareDetails details={details} setDetails={setDetails} />
        </Row>
    )
}
