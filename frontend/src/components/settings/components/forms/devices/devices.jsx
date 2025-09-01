import { Col, Row, Icon, TextBlock } from './../../../../../utils/style_components';
import { Accordion, Button, Card } from 'react-bootstrap';
import { useFileContext } from '../../../../../hooks';
import './styles.css';
import React from 'react';
import { DeviceDetails } from './components';


const DeviceAccordion = ({ label, children, className, ...kwargs }) => {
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
                    margin: '-1px',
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

export const Devices = () => {
    const { devices, nodes } = useFileContext();
    const [details, setDetails] = React.useState(false)

    return (
        <Row style={{ width: '100%', height: '100%', gridTemplateColumns: '100%', gridTemplateRows: 'max-content 1fr', padding: '5vw' }}>
            <Row style={{ padding: '0 5vw' }}>
                <Col>
                    <p className="fs-3">Dispositivos</p>
                </Col>
                <Col width='1fr' />
                <Col>
                    <Button>
                        <p className="d-inline px-2 fs-4" >+</p>
                        <p className="d-inline fs-5">Agregar dispositivo</p>
                    </Button>
                </Col>
            </Row>
            <Row style={{ width: '100%', height: 'max-content', gridTemplateColumns: '100%', padding: '0 5vw' }}>
                <DeviceAccordion className='' label='Hubs'>{
                    devices && devices.map(
                        device => (
                            <Card role='button'
                                onClick={() => setDetails(true)}
                                className='border-round mx-2 my-1'
                                key={JSON.stringify(device)}>
                                <Card.Title>
                                    <p style={{
                                        margin: "1.2vw"
                                    }}>{
                                            device.fileName
                                        }</p>
                                    <hr className='mx-2 my-0' />
                                </Card.Title>
                                <Card.Body>
                                    <p>{
                                        device.info.zoneId
                                    }</p>
                                    <p>{
                                        device.sn
                                    }</p>
                                </Card.Body>
                            </Card>
                        )
                    )
                }</DeviceAccordion>
                <DeviceAccordion label='Sensores'>{
                    nodes && nodes.map(
                        node => (
                            <Card role='button'
                                onClick={() => setDetails(true)}
                                className={`border-round mx-2 my-1`}
                                key={JSON.stringify(node)}
                            >
                                <Card.Title>
                                    <p style={{
                                        margin: "1.2vw"
                                    }}>{
                                            node.name
                                        }</p>
                                    <hr className='mx-2 my-0' />
                                </Card.Title>
                                <Card.Body>
                                    <p>{
                                        node.fileName
                                    }</p>
                                    <p>{
                                        node.nodeId
                                    }</p>
                                </Card.Body>
                            </Card>
                        )
                    )
                }</DeviceAccordion>
                <DeviceAccordion label='Controladores'>?</DeviceAccordion>
                <DeviceDetails details={details} setDetails={setDetails} />
            </Row>
        </Row>
    )
}
